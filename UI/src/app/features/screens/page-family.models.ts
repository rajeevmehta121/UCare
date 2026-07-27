import { PermissionCode } from '../../domain';

export interface PageFamilyItem {
  id: string;
  screenId: string;
  label: string;
  routeFamily: string;
  permission: PermissionCode;
  mobileMode: string;
  status: 'ready' | 'draft' | 'blocked' | 'review';
  validation: string;
  security: string;
  action: string;
}
