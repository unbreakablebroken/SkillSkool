# SkillSkool Firestore Security Specification

## 1. Data Invariants
1. A `UserProfile` document at `/users/{userId}` can only be read, created, or updated by the authenticated, email-verified user whose `request.auth.uid == userId`.
2. `UserProfile.uid` must always equal `request.auth.uid` and remain immutable after creation; `createdAt` must remain immutable and equal `request.time` on creation.
3. A `CourseEnrollment` document at `/users/{userId}/enrollments/{courseId}` requires the parent `/users/{userId}` document to exist (Master Gate), and can only be read, listed, created, updated, or deleted by the owning authenticated user (`request.auth.uid == userId`).
4. `CourseEnrollment.userId` must match `request.auth.uid` and `CourseEnrollment.courseId` must match the `{courseId}` path variable.
5. `CourseEnrollment.status` may only transition from `'enrolled'` to `'completed'`; once `'completed'`, terminal state locking prevents further updates.
6. All string fields enforce strict `.size()` bounds, all IDs match `^[a-zA-Z0-9_\-]+$`, and all writes enforce exact `keys().hasAll(...) && keys().hasOnly(...)` / `affectedKeys().hasOnly(...)` key allowlists.

## 2. Adversarial "Dirty Dozen" Payloads (All Expected: PERMISSION_DENIED)
1. **Unauthenticated Profile Read**: Unauthenticated client `get('/users/userA')`.
2. **Cross-User Profile Read (PII Leak)**: Signed-in `userB` attempts `get('/users/userA')`.
3. **Unverified Email Write**: Signed-in user with `email_verified: false` creates `/users/userA`.
4. **UID Spoofing on Profile Create**: `userB` creates `/users/userB` with `uid: "userA"`.
5. **Shadow Field Injection on Profile**: `userA` creates `/users/userA` with extra `isAdmin: true`.
6. **Client-Forged Timestamp**: `userA` creates `/users/userA` with `createdAt: "2020-01-01T00:00:00Z"` instead of server `request.time`.
7. **Immutable Field Tampering**: `userA` updates `/users/userA` attempting to alter `uid` or `createdAt`.
8. **Blanket User List Scraping**: `userA` attempts `list('/users')`.
9. **Orphaned Enrollment Write**: `userA` creates `/users/userA/enrollments/html-css` before `/users/userA` exists.
10. **Cross-User Enrollment Hijack**: `userB` creates or lists `/users/userA/enrollments`.
11. **ID Poisoning**: `userA` writes `/users/userA/enrollments/bad$id..!` with disallowed characters or >128 chars.
12. **Terminal State Bypass & Value Poisoning**: `userA` updates a `'completed'` enrollment back to `'enrolled'` or sets `price: "free"` (wrong type).
