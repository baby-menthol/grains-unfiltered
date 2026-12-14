# Grain — Creator Patterns & Authentication

**Status:** Draft  
**Last updated:** 2026-07-25  
**Owner:** Grain product team

## 1. Overview

Grain is a living library of community-created wallpaper patterns. Creators can submit seamless SVG patterns, receive attribution, and make their work available for remixing in the Grain wallpaper generator.

This phase adds creator accounts, Apple and Google authentication, and a secure Firebase-backed submission workflow for SVG files and pattern metadata.

## 2. Problem

The current prototype uses local/static pattern data. It cannot reliably:

- identify and credit creators;
- persist uploaded SVG files;
- moderate submissions before publication;
- associate patterns with a creator account;
- protect uploads from unauthorized writes or unsafe SVG content.

## 3. Goals

- Let creators sign in with Apple or Google.
- Provide dedicated login and signup experiences.
- Provide a creator dashboard showing the authenticated user’s uploaded patterns.
- Let authenticated creators submit an SVG pattern and attribution details.
- Store SVG binaries in Firebase Cloud Storage.
- Store searchable pattern metadata in Cloud Firestore.
- Keep new submissions private until approved.
- Preserve creator attribution when patterns are used or exported.
- Provide a foundation for an admin moderation workflow.

## 4. Non-goals

- Building a full social profile system in this phase.
- Supporting arbitrary raster uploads.
- Publicly publishing every upload automatically.
- Implementing payments, licensing sales, or creator royalties.
- Building native iOS or Android applications.

## 5. Users and roles

### Visitor

- Browse approved patterns.
- Open the wallpaper generator.
- View creator attribution.
- Cannot submit a pattern.

### Creator

- Sign in with Apple or Google.
- Submit SVG patterns and creator information.
- View the status of their own submissions.
- Delete or request removal of their own submissions.

### Admin

- View pending submissions.
- Inspect the SVG and metadata.
- Approve or reject submissions.
- Remove published patterns when necessary.

## 6. Authentication requirements

The app must support:

- Sign in with Google through Firebase Authentication.
- Sign in with Apple through Firebase Authentication.
- Sign out.
- Persistent session state across page refreshes.
- Account linking when a creator uses both providers, where Firebase can safely identify the same account.
- Account deletion and associated data cleanup.

### Login and signup pages

The product must provide dedicated authentication pages rather than requiring authentication only from the upload form:

- `/login` — sign in with Apple or Google;
- `/signup` — create an account with Apple or Google;
- authenticated users may be redirected away from these pages to the dashboard;
- unauthenticated users who visit a protected route are redirected to `/login`;
- the UI must show loading, cancellation, and provider error states.

Because Apple and Google verify the user through their identity providers, the application does not need to collect or verify a password in this phase. Firebase Auth ID tokens and the active Firebase session are the source of truth for authentication.

Apple users may choose a private relay email address. The submission form must therefore collect a public creator name or studio name separately from the authentication email.

Apple configuration requires an Apple Developer account, Service ID, Team ID, key ID, private key, and the Firebase OAuth return URL:

```text
https://<firebase-project-id>.firebaseapp.com/__/auth/handler
```

## 7. Creator submission flow

1. Visitor selects **Submit your pattern**.
2. If unauthenticated, the app presents Apple and Google sign-in options.
3. Creator enters:
   - pattern title;
   - public name or studio name;
   - optional description;
   - rights confirmation;
   - SVG file.
4. Client validates file extension, MIME type, and file size before upload.
5. SVG is uploaded to a creator-scoped Cloud Storage path.
6. A Firestore document is created with `pending` status.
7. A server-side process validates and sanitizes the SVG.
8. Admin reviews the submission.
9. Approved patterns become visible in the public library.
10. The creator receives a status message in the app.

Authentication is required before step 3. Direct navigation to the upload route, direct Storage requests, and direct Firestore writes must all be rejected when there is no authenticated Firebase user.

## 8. Creator dashboard

Authenticated creators must have a protected dashboard at `/dashboard`.

The dashboard must:

- show the current creator’s display name and authentication provider(s);
- list only patterns where `creatorId` equals the authenticated Firebase UID;
- show each pattern’s title, created date, preview, and status;
- distinguish `pending`, `approved`, `rejected`, and `removed` states;
- provide an action to start a new upload;
- show rejection feedback when an admin provides a rejection reason;
- provide a sign-out action.

The dashboard must never trust a client-provided creator ID. Queries and security rules must use the authenticated Firebase UID.

## 9. Upload validation and verification

The upload experience must validate both the user and the file:

### Authentication validation

- The user must have an active Firebase Auth session.
- The Firebase user must have a valid UID before an upload begins.
- The client must handle expired sessions and redirect to `/login`.
- Firebase Storage and Firestore rules must independently enforce authentication; hiding the upload UI is not sufficient.

### File and form validation

- Pattern title is required and has a bounded length.
- Public creator/studio name is required.
- Rights confirmation is required.
- Only SVG files are accepted.
- MIME type and file extension are checked.
- File size is limited.
- Empty, malformed, or unsafe SVG files are rejected.
- Server-side sanitization and validation are required before moderation or publication.

### Verification result

The user should see a clear result for each submission:

- `Upload started`;
- `Upload failed — please sign in again`;
- `Upload failed — invalid SVG`;
- `Submitted for review`.

## 10. Firebase data model

### Firestore: `users/{uid}`

```text
displayName
email
photoURL
providers: ["google.com", "apple.com"]
role: "creator" | "admin"
createdAt
updatedAt
```

### Firestore: `patterns/{patternId}`

```text
title
description
creatorId
creatorName
storagePath
previewPath
contentType: "image/svg+xml"
fileSize
status: "pending" | "approved" | "rejected" | "removed"
rejectionReason
rightsConfirmed: true
createdAt
updatedAt
approvedAt
approvedBy
```

### Cloud Storage paths

```text
submissions/{uid}/{patternId}/original.svg
submissions/{uid}/{patternId}/preview.svg
patterns/{patternId}/pattern.svg
```

The original upload should remain private. A sanitized approved copy or controlled download URL should be used by the public library.

## 11. SVG validation and safety

The system must:

- accept only SVG files;
- enforce a maximum file size;
- validate the declared MIME type and file contents;
- remove scripts, event handlers, unsafe external references, and embedded executable content;
- reject malformed or unsafe SVGs;
- generate or store a sanitized preview;
- preserve creator attribution outside the SVG as Firestore metadata.

SVG sanitization must not rely only on browser-side validation. Server-side validation is required before approval.

## 12. Authorization and security

- Unauthenticated users cannot upload files or create pattern documents.
- A creator can write only to their own submission path.
- A creator can read only their own pending/rejected submissions.
- Public users can read only approved pattern metadata and approved assets.
- Only admins can approve, reject, remove, or change moderation status.
- Firestore and Storage rules must validate ownership, status transitions, MIME type, and file size.
- Firebase configuration values may be exposed in the frontend; security must come from Authentication, App Check, and Firebase Security Rules.
- The Firebase Emulator Suite should be used to test rules locally.

## 13. Public library and generator behavior

- The library displays approved patterns only.
- Each pattern displays its title and creator name.
- The generator can load an approved SVG/pattern record.
- Exports preserve the creator credit when the credit toggle is enabled.
- Removed patterns no longer appear in new public queries.

## 14. UX requirements

- Apple and Google buttons must be visually distinct and accessible.
- Authentication errors must be shown in plain language.
- Upload progress must be visible.
- The creator must see a success state after submission.
- The creator must see whether a submission is pending, approved, rejected, or removed.
- The upload form must clearly explain rights ownership and attribution.
- The flow must work on desktop and mobile layouts.

## 15. Acceptance criteria

- A new user can authenticate with Google.
- A new user can authenticate with Apple.
- `/login` and `/signup` pages are available and functional.
- An unauthenticated user cannot access `/dashboard` or the upload form.
- An authenticated user can open `/dashboard` and see their uploaded patterns.
- A user cannot see another user’s pending or rejected patterns.
- The authenticated Firebase UID is attached to every submission.
- A direct unauthenticated Storage or Firestore write is rejected by Firebase rules.
- An unauthenticated upload attempt is rejected by Firebase rules.
- Required form fields, rights confirmation, MIME type, extension, and file size are validated.
- A creator cannot write into another creator’s Storage path.
- A valid SVG creates a pending Firestore record and Storage object.
- An invalid, oversized, or unsafe SVG is rejected.
- Pending patterns do not appear in the public library.
- An admin can approve a pattern and make it publicly visible.
- Approved patterns show the correct creator attribution in the library and generator.
- Account deletion removes or anonymizes the creator’s profile and associated submissions according to the retention policy.
- `npm run build` succeeds in the deployment environment.

## 16. Proposed implementation phases

### Phase 1 — Firebase foundation

- Create Firebase project.
- Enable Authentication, Firestore, Storage, and App Check.
- Add Firebase SDK and environment configuration.
- Add local emulator configuration.

### Phase 2 — Authentication

- Add Google provider.
- Configure Apple provider and Apple Developer credentials.
- Add `/login` and `/signup` pages.
- Add session provider and sign-in UI.
- Add account linking and sign-out.

### Phase 3 — Protected creator experience

- Add route guards.
- Add `/dashboard`.
- Load the authenticated creator’s patterns from Firestore.
- Add status and rejection states.

### Phase 4 — Creator submissions

- Add authenticated upload form.
- Add client-side form and file validation.
- Upload SVG to Cloud Storage.
- Create Firestore metadata record.
- Add upload progress and status feedback.

### Phase 5 — Validation and moderation

- Add server-side SVG sanitizer.
- Add admin role and moderation screen.
- Add approval/rejection workflow.
- Publish sanitized assets only.

### Phase 6 — Library integration

- Replace static pattern data with approved Firestore queries.
- Connect approved assets to the generator.
- Preserve creator credit in previews and exports.

## 17. Open decisions

- Maximum SVG file size.
- Whether creators can edit submissions after approval.
- Whether approved SVGs are downloadable or only usable in the generator.
- Admin invite and role-management process.
- Pattern license shown to users.
- Data retention period for rejected and removed submissions.
- Whether account deletion immediately deletes creator assets or retains attribution under a deletion policy.
