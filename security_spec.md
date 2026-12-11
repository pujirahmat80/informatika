# Security Specification — Remidial ASAS I Informatika VII

## 1. Data Invariants
1. Every document in `/exam_results/{resultId}` must use an alphanumeric/underscore/hyphen `resultId` (`^[a-zA-Z0-9_\-]+$`, max 128 chars) matching `id`.
2. Students do not require Google email accounts to submit; however, on `create`, `teacherNote` MUST be empty (`""`), `totalQuestions` MUST equal `40`, `score` MUST be between `0` and `100`, `absen` MUST be an integer in `1..40`, `kelas` MUST be in `['VII A'..'VII G']`, and `createdAt == request.time && updatedAt == request.time`.
3. `allow list`, `allow update`, and `allow delete` on `/exam_results` are strictly restricted to the verified admin account (`pujirahmat80@guru.smp.belajar.id` with `email_verified == true`).
4. Single-document `allow get` on `/exam_results/{resultId}` is allowed for admins or clients holding the exact unguessable `resultId` (so students receive live teacher notes for their own submitted attempt without exposing the collection list).
5. On `update` by Admin, immutable fields (`id`, `studentName`, `kelas`, `absen`, `deviceId`, `score`, `correctCount`, `pgCorrect`, `pgkCorrect`, `bsCorrect`, `totalQuestions`, `passed`, `durationSeconds`, `violationCount`, `createdAt`) cannot be altered; only `teacherNote` and `updatedAt == request.time` can change.

## 2. Dirty Dozen Adversarial Payloads
1. Unauthenticated `list` query on `/exam_results` -> DENIED.
2. Unverified email claim spoofing `pujirahmat80@guru.smp.belajar.id` with `email_verified: false` -> DENIED.
3. Non-admin Google user (`other@gmail.com`) attempting `list`, `update`, or `delete` -> DENIED.
4. Student `create` with shadow field `{ isAdmin: true }` -> DENIED (`hasOnly` check).
5. Student `create` pre-populating `teacherNote: "Selamat lulus"` -> DENIED (`teacherNote == ''` enforced).
6. Student `create` with spoofed `createdAt` timestamp not equal to `request.time` -> DENIED.
7. Student `create` with invalid `kelas: "VIII A"` or `kelas: "Hacker"` -> DENIED.
8. Student `create` with `absen: 999` or `score: 150` -> DENIED.
9. Resource poisoning: `studentName` of 5000 characters or `resultId` with `/` / spaces -> DENIED.
10. Student attempting to `update` their own `score` or `passed` after submission -> DENIED.
11. Admin `update` attempting to tamper with `score` or `createdAt` -> DENIED (`affectedKeys().hasOnly(['teacherNote', 'updatedAt'])`).
12. Write to an undeclared collection `/admins/hack` or `/test/doc` -> DENIED (catch-all deny).
