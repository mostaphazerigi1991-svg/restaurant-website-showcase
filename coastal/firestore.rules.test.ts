export const DIRTY_DOZEN_PAYLOADS = [
  { name: 'Unauthenticated settings overwrite', path: 'settings/restaurant', op: 'update', expected: 'PERMISSION_DENIED' },
  { name: 'Non-admin menu price tampering', path: 'menuItems/lamb-shank', op: 'update', expected: 'PERMISSION_DENIED' },
  { name: 'Unauthenticated reservation get', path: 'reservations/res-1', op: 'get', expected: 'PERMISSION_DENIED' },
  { name: 'Unauthenticated reservation list scrape', path: 'reservations', op: 'list', expected: 'PERMISSION_DENIED' },
  { name: 'Non-admin inquiry list scrape', path: 'inquiries', op: 'list', expected: 'PERMISSION_DENIED' },
  { name: 'Guest reservation status forgery', path: 'reservations/res-2', op: 'create', payload: { status: 'confirmed' }, expected: 'PERMISSION_DENIED' },
  { name: 'Guest reservation shadow field injection', path: 'reservations/res-3', op: 'create', payload: { vipFreeMeal: true }, expected: 'PERMISSION_DENIED' },
  { name: 'Guest reservation forged timestamp', path: 'reservations/res-4', op: 'create', payload: { createdAt: '2020-01-01' }, expected: 'PERMISSION_DENIED' },
  { name: 'Oversized notes DoS', path: 'reservations/res-5', op: 'create', payload: { notes: 'x'.repeat(2000) }, expected: 'PERMISSION_DENIED' },
  { name: 'Invalid path traversal ID', path: 'reservations/bad..id', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Unverified admin email spoofing', path: 'settings/restaurant', op: 'update', auth: { email_verified: false }, expected: 'PERMISSION_DENIED' },
  { name: 'Self-promotion in admins collection', path: 'admins/attacker-uid', op: 'create', expected: 'PERMISSION_DENIED' },
] as const;
