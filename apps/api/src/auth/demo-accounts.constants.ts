import type { DemoRole } from '@repo/schema';

export const DEMO_SOCIETY_ID = 'soc_demo_portl';
export const DEMO_TOWER_ID = 'twr_demo_a';
export const DEMO_FLAT_ID = 'flt_demo_101';

export const DEMO_ACCOUNT_EMAILS: Record<DemoRole, string> = {
  ADMIN: 'demo.admin@portl.app',
  GUARD: 'demo.guard@portl.app',
  RESIDENTS: 'demo.resident@portl.app',
};
