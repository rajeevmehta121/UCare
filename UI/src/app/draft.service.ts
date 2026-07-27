import { Injectable, computed, signal } from '@angular/core';
import { DraftEnvelope, SyncQueueItem } from './domain';
import { MockDataService } from './mock-data.service';

@Injectable({ providedIn: 'root' })
export class DraftService {
  private readonly localDraftsSignal = signal<DraftEnvelope[]>([]);
  private readonly syncQueueSignal = signal<SyncQueueItem[]>([]);
  readonly storageStatus = signal('Loading local draft store');
  readonly localDraftCount = computed(() => this.localDraftsSignal().length);
  readonly syncQueue = this.syncQueueSignal.asReadonly();
  readonly queuedSyncCount = computed(() => this.syncQueueSignal().filter((item) => item.status === 'queued' || item.status === 'failed').length);
  readonly conflictCount = computed(() => this.currentDrafts().filter((draft) => draft.syncStatus === 'conflict').length);
  readonly currentDrafts = computed(() =>
    [...this.localDraftsSignal(), ...this.data.db().drafts].filter((draft) => draft.tenantId === this.data.selectedTenantId()),
  );

  readonly saveState = computed(() => {
    if (this.data.offline()) return 'Waiting to sync';
    if (this.currentDrafts().some((x) => x.syncStatus === 'conflict')) return 'Conflict requires review';
    if (this.currentDrafts().some((x) => x.syncStatus === 'failed')) return 'Save failed - retrying';
    return 'Saved as draft';
  });

  constructor(private readonly data: MockDataService) {
    void this.loadPersistedDrafts();
  }

  missingSummary(draft: DraftEnvelope): string {
    return draft.missingItems.length > 0 ? draft.missingItems.join(', ') : 'No blocking fields for draft; submit validation still applies.';
  }

  async createLocalDraft(screenTitle: string): Promise<DraftEnvelope> {
    const now = new Date().toISOString();
    const draft: DraftEnvelope = {
      id: `local-draft-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      tenantId: this.data.selectedTenantId(),
      entityType: 'workspace-draft',
      ownerUserId: this.data.selectedPersonaId(),
      sourceType: 'manual',
      title: `Local ${screenTitle} draft`,
      saveState: this.data.offline() ? 'Waiting to sync' : 'Saved as draft',
      missingItems: this.data.offline() ? ['Sync before final submit'] : ['Final validation before submit'],
      syncStatus: this.data.offline() ? 'local-only' : 'pending',
      updatedAt: now,
      provenance: ['Local draft framework', 'IndexedDB recovery store', this.data.offline() ? 'Offline capture' : 'Manual save'],
    };

    this.localDraftsSignal.update((drafts) => [draft, ...drafts]);
    this.syncQueueSignal.update((items) => [
      {
        id: `sync-${draft.id}`,
        draftId: draft.id,
        tenantId: draft.tenantId,
        ownerUserId: draft.ownerUserId,
        action: 'create-draft',
        status: 'queued',
        attempts: 0,
        queuedAt: now,
      },
      ...items,
    ]);
    await this.persistDraft(draft);
    return draft;
  }

  async createConflictDraft(screenTitle: string): Promise<DraftEnvelope> {
    const now = new Date().toISOString();
    const draft: DraftEnvelope = {
      id: `local-conflict-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      tenantId: this.data.selectedTenantId(),
      entityType: 'workspace-draft',
      ownerUserId: this.data.selectedPersonaId(),
      sourceType: 'manual',
      title: `Conflict ${screenTitle} draft`,
      saveState: 'Conflict requires review',
      missingItems: ['Conflict resolution'],
      syncStatus: 'conflict',
      updatedAt: now,
      provenance: ['Local draft framework', 'IndexedDB recovery store', 'Server version changed before sync'],
    };

    this.localDraftsSignal.update((drafts) => [draft, ...drafts]);
    this.syncQueueSignal.update((items) => [
      {
        id: `sync-${draft.id}`,
        draftId: draft.id,
        tenantId: draft.tenantId,
        ownerUserId: draft.ownerUserId,
        action: 'update-draft',
        status: 'conflict',
        attempts: 1,
        lastError: 'Server version changed before local draft replay.',
        queuedAt: now,
      },
      ...items,
    ]);
    await this.persistDraft(draft);
    return draft;
  }

  async resolveConflicts(): Promise<void> {
    const conflictIds = new Set(this.localDraftsSignal().filter((draft) => draft.syncStatus === 'conflict').map((draft) => draft.id));
    if (conflictIds.size === 0) return;

    const resolvedAt = new Date().toISOString();
    const updatedDrafts = this.localDraftsSignal().map((draft) =>
      conflictIds.has(draft.id)
        ? {
            ...draft,
            saveState: 'Saved as draft' as const,
            syncStatus: 'pending' as const,
            updatedAt: resolvedAt,
            missingItems: draft.missingItems.filter((item) => item !== 'Conflict resolution'),
            provenance: [...draft.provenance, 'Conflict resolved with merge review'],
          }
        : draft,
    );

    this.localDraftsSignal.set(updatedDrafts);
    this.syncQueueSignal.update((items) =>
      items.map((item) =>
        conflictIds.has(item.draftId)
          ? {
              ...item,
              status: 'queued' as const,
              attempts: item.attempts + 1,
              lastError: undefined,
              queuedAt: resolvedAt,
            }
          : item,
      ),
    );

    await Promise.all(updatedDrafts.filter((draft) => conflictIds.has(draft.id)).map((draft) => this.persistDraft(draft)));
  }

  async syncLocalDrafts(): Promise<void> {
    if (this.data.offline()) {
      this.syncQueueSignal.update((items) =>
        items.map((item) =>
          item.status === 'queued'
            ? { ...item, status: 'failed' as const, attempts: item.attempts + 1, lastError: 'Device is offline; sync waits for connectivity.' }
            : item,
        ),
      );
      return;
    }

    const syncableIds = new Set(this.syncQueueSignal().filter((item) => item.status === 'queued' || item.status === 'failed').map((item) => item.draftId));
    if (syncableIds.size === 0) return;

    const syncedAt = new Date().toISOString();
    const updatedDrafts = this.localDraftsSignal().map((draft) =>
      syncableIds.has(draft.id)
        ? {
            ...draft,
            saveState: 'Saved as draft' as const,
            syncStatus: 'synced' as const,
            updatedAt: syncedAt,
            missingItems: draft.missingItems.filter((item) => item !== 'Sync before final submit'),
            provenance: [...draft.provenance, 'Sync queue replayed'],
          }
        : draft,
    );

    this.localDraftsSignal.set(updatedDrafts);
    this.syncQueueSignal.update((items) =>
      items.map((item) =>
        syncableIds.has(item.draftId)
          ? { ...item, status: 'synced' as const, attempts: item.attempts + 1, lastError: undefined, syncedAt }
          : item,
      ),
    );

    await Promise.all(updatedDrafts.filter((draft) => syncableIds.has(draft.id)).map((draft) => this.persistDraft(draft)));
  }

  private async loadPersistedDrafts(): Promise<void> {
    try {
      const drafts = await this.readAllDrafts();
      this.localDraftsSignal.update((current) => mergeDrafts(current, drafts));
      const loadedQueueItems = drafts
        .filter((draft) => draft.syncStatus === 'local-only' || draft.syncStatus === 'pending' || draft.syncStatus === 'failed' || draft.syncStatus === 'conflict')
        .map((draft) => ({
            id: `sync-${draft.id}`,
            draftId: draft.id,
            tenantId: draft.tenantId,
            ownerUserId: draft.ownerUserId,
            action: draft.syncStatus === 'conflict' ? 'update-draft' as const : 'create-draft' as const,
            status: draft.syncStatus === 'conflict' ? 'conflict' as const : 'queued' as const,
            attempts: 0,
            lastError: draft.syncStatus === 'conflict' ? 'Server version changed before local draft replay.' : undefined,
            queuedAt: draft.updatedAt,
          }));
      this.syncQueueSignal.update((current) => mergeQueueItems(current, loadedQueueItems));
      this.storageStatus.set(`IndexedDB ready · ${this.localDraftCount()} local drafts`);
    } catch {
      this.storageStatus.set('Memory draft fallback active');
    }
  }

  private async persistDraft(draft: DraftEnvelope): Promise<void> {
    try {
      const db = await openDraftDb();
      await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('drafts', 'readwrite');
      tx.objectStore('drafts').put(draft);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
      });
      this.storageStatus.set(`IndexedDB ready · ${this.localDraftCount()} local drafts`);
    } catch {
      this.storageStatus.set(`Memory draft fallback active · ${this.localDraftCount()} local drafts`);
    }
  }

  private async readAllDrafts(): Promise<DraftEnvelope[]> {
    const db = await openDraftDb();
    return new Promise<DraftEnvelope[]>((resolve, reject) => {
      const tx = db.transaction('drafts', 'readonly');
      const request = tx.objectStore('drafts').getAll();
      request.onsuccess = () => {
        db.close();
        resolve(request.result as DraftEnvelope[]);
      };
      request.onerror = () => {
        db.close();
        reject(request.error);
      };
    });
  }
}

function mergeDrafts(current: DraftEnvelope[], loaded: DraftEnvelope[]): DraftEnvelope[] {
  const byId = new Map<string, DraftEnvelope>();
  for (const draft of [...loaded, ...current]) byId.set(draft.id, draft);
  return [...byId.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

function mergeQueueItems(current: SyncQueueItem[], loaded: SyncQueueItem[]): SyncQueueItem[] {
  const byId = new Map<string, SyncQueueItem>();
  for (const item of [...loaded, ...current]) byId.set(item.id, item);
  return [...byId.values()].sort((a, b) => b.queuedAt.localeCompare(a.queuedAt));
}

function openDraftDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) {
      reject(new Error('IndexedDB is unavailable.'));
      return;
    }

    const request = globalThis.indexedDB.open('unified-care-local-drafts', 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('drafts')) {
        const store = db.createObjectStore('drafts', { keyPath: 'id' });
        store.createIndex('tenantId', 'tenantId');
        store.createIndex('ownerUserId', 'ownerUserId');
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
