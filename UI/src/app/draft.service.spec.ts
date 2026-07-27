import { TestBed } from '@angular/core/testing';
import { DraftService } from './draft.service';
import { MockDataService } from './mock-data.service';

describe('DraftService', () => {
  beforeEach(async () => {
    TestBed.configureTestingModule({});
    await deleteDraftDb();
  });

  afterEach(async () => {
    TestBed.resetTestingModule();
    await deleteDraftDb();
  });

  it('creates a local draft with tenant, owner, missing-item, and provenance metadata', async () => {
    const service = TestBed.inject(DraftService);
    const data = TestBed.inject(MockDataService);
    data.setPersona('user-maria-lopez');
    data.setFailure('offline', true);

    const draft = await service.createLocalDraft('Daily Ops');

    expect(draft.title).toBe('Local Daily Ops draft');
    expect(draft.tenantId).toBe('tenant-sunrise');
    expect(draft.ownerUserId).toBe('user-maria-lopez');
    expect(draft.syncStatus).toBe('local-only');
    expect(draft.missingItems).toContain('Sync before final submit');
    expect(draft.provenance).toContain('IndexedDB recovery store');
    expect(service.currentDrafts()).toContain(draft);
  });

  it('recovers IndexedDB drafts in a fresh service instance', async () => {
    const firstService = TestBed.inject(DraftService);
    await firstService.createLocalDraft('Billing');

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const recoveredService = TestBed.inject(DraftService);

    await waitFor(() => recoveredService.currentDrafts().some((draft) => draft.title === 'Local Billing draft'));

    expect(recoveredService.currentDrafts().some((draft) => draft.title === 'Local Billing draft')).toBeTrue();
    expect(recoveredService.storageStatus()).toContain('IndexedDB ready');
  });

  it('keeps queued sync work failed while offline and replays it when online', async () => {
    const service = TestBed.inject(DraftService);
    const data = TestBed.inject(MockDataService);
    data.setFailure('offline', true);
    const draft = await service.createLocalDraft('Transport');

    await service.syncLocalDrafts();

    expect(service.queuedSyncCount()).toBe(1);
    expect(service.syncQueue().find((item) => item.draftId === draft.id)?.status).toBe('failed');
    expect(service.currentDrafts().find((item) => item.id === draft.id)?.syncStatus).toBe('local-only');

    data.setFailure('offline', false);
    await service.syncLocalDrafts();

    const syncedDraft = service.currentDrafts().find((item) => item.id === draft.id);
    expect(service.queuedSyncCount()).toBe(0);
    expect(service.syncQueue().find((item) => item.draftId === draft.id)?.status).toBe('synced');
    expect(syncedDraft?.syncStatus).toBe('synced');
    expect(syncedDraft?.provenance).toContain('Sync queue replayed');
  });

  it('creates, recovers, resolves, and syncs a conflict draft through merge review', async () => {
    const firstService = TestBed.inject(DraftService);
    const conflictDraft = await firstService.createConflictDraft('IDD Shift');

    expect(conflictDraft.syncStatus).toBe('conflict');
    expect(firstService.conflictCount()).toBe(1);
    expect(firstService.syncQueue().find((item) => item.draftId === conflictDraft.id)?.status).toBe('conflict');

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const recoveredService = TestBed.inject(DraftService);

    await waitFor(() => recoveredService.conflictCount() === 1);
    await recoveredService.resolveConflicts();

    const resolvedDraft = recoveredService.currentDrafts().find((draft) => draft.id === conflictDraft.id);
    expect(recoveredService.conflictCount()).toBe(0);
    expect(resolvedDraft?.syncStatus).toBe('pending');
    expect(resolvedDraft?.missingItems).not.toContain('Conflict resolution');
    expect(resolvedDraft?.provenance).toContain('Conflict resolved with merge review');
    expect(recoveredService.syncQueue().find((item) => item.draftId === conflictDraft.id)?.status).toBe('queued');

    await recoveredService.syncLocalDrafts();

    expect(recoveredService.currentDrafts().find((draft) => draft.id === conflictDraft.id)?.syncStatus).toBe('synced');
  });
});

function waitFor(predicate: () => boolean): Promise<void> {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const timer = setInterval(() => {
      if (predicate()) {
        clearInterval(timer);
        resolve();
      } else if (Date.now() - started > 3000) {
        clearInterval(timer);
        reject(new Error('Timed out waiting for draft recovery.'));
      }
    }, 25);
  });
}

function deleteDraftDb(): Promise<void> {
  return new Promise((resolve) => {
    const request = indexedDB.deleteDatabase('unified-care-local-drafts');
    request.onsuccess = () => resolve();
    request.onerror = () => resolve();
    request.onblocked = () => resolve();
  });
}
