# Firestore Security Specification (Restaurant)

## 1. Data Invariants
1. Public catalog collections (`settings`, `menuItems`, `gallery`) are readable by all visitors and writable only by verified authorized staff (`isAdmin()`).
2. Confidential customer PII (`reservations`, `inquiries`) cannot be read, listed, updated, or deleted by unauthenticated or non-admin users.
3. Guest `reservations` creation strictly forces `status == 'pending_confirmation'`, `staffNotes == ''`, server timestamps (`createdAt == request.time`, `updatedAt == request.time`), and strict key/type/size validation.
4. Guest `inquiries` creation strictly forces `status == 'new'` and `createdAt == request.time`.
5. Document IDs on single-document operations are strictly bounded to `^[a-zA-Z0-9_-]+$` and `<= 128` chars.
6. Admin privilege checks strictly require `request.auth.token.email_verified == true`.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. Unauthenticated write to `/settings/restaurant` -> PERMISSION_DENIED
2. Non-admin authenticated write to `/menuItems/lamb-shank` -> PERMISSION_DENIED
3. Unauthenticated `get` on `/reservations/res-1` -> PERMISSION_DENIED
4. Unauthenticated `list` on `/reservations` -> PERMISSION_DENIED
5. Non-admin authenticated `list` on `/inquiries` -> PERMISSION_DENIED
6. Guest reservation create attempting to forge `status: "confirmed"` -> PERMISSION_DENIED
7. Guest reservation create injecting a shadow field `vipFreeMeal: true` -> PERMISSION_DENIED
8. Guest reservation create with forged client-side `createdAt` timestamp -> PERMISSION_DENIED
9. Guest reservation create with oversized `notes` (> 1000 chars) -> PERMISSION_DENIED
10. Guest reservation create with malformed document ID (`../../evil`) -> PERMISSION_DENIED
11. Unverified email (`email_verified: false`) matching admin email attempting update -> PERMISSION_DENIED
12. Non-admin attempting self-promotion by writing `/admins/{uid}` -> PERMISSION_DENIED
