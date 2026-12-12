# Full Edition status

Baseline: 2280f3311eebf59c6e1b39aa361ca6215fabf2bb; Quality checks #71 (48919444953) succeeded: npm test and npm run build.

## Assessment audit (live database, 2026-12-12)
- Public RPC wrappers submit_assessment and create_numeric_assessment grant execute to authenticated, not PUBLIC.
- Private grading function checks auth.uid(), published course and independent access or approved class membership. Grades numeric answers against private keys. Unique student/assessment and student/request constraints prevent duplicate rows.
- Verified effective privileges: authenticated and anon cannot SELECT private keys; authenticated cannot INSERT or UPDATE results; anon cannot execute submit_assessment.
- Result SELECT policy restricts student_id to auth.uid().
- No database mutation performed. These are metadata checks, not multi-user runtime tests.
- IndexedDB draft implementation committed; browser recovery, concurrent tabs, network interruption and cross-account tests remain outstanding. Offline reopening requires server access currently.
- Server accepts incomplete answers as incorrect; UI requires all answers. Review intended submission policy before changing.

## MASTER_SPEC matrix
| Area | Evidence | Remaining gate |
|---|---|---|
| Auth/profile | AuthGate, Google PKCE | OAuth runtime, role tests |
| Class membership | JoinClass referenced | approval and isolation tests |
| Course builder | SavedCourses, AssessmentBuilder | versioning/import/export audit |
| Assigned learning | AssignedLearning, module progress | functional and access tests |
| Curriculum VII–IX | catalog referenced | full content and teacher validation |
| Practice/adaptive/remedial | Practice referenced | coverage and rule audit |
| Assessment | Assessment, AssessmentBuilder, RPC | browser, integration, concurrency tests |
| Labs | main Lab, ExtraLab | all-topic coverage |
| Knowledge | Knowledge referenced | content audit |
| XP/badges/certificates | unverified | implementation audit |
| Analytics/export | unverified | implementation audit |
| Offline/PWA | service worker registration, IndexedDB drafts | offline recovery and account isolation |
| Security/audit/backup | assessment metadata checks | full RLS, storage, audit, restore tests |
| UI/accessibility | existing React UI | responsive, dark mode, accessibility tests |
| Deployment | no matching Vercel project found in prior search | free preview, env, OAuth, smoke tests |
| QA | existing CI green | E2E, 36-user load, regression |

## Release and recovery
Keep main unchanged until all mandatory gates pass. Use only v1-full-edition and existing Supabase project; do not touch quiz tables or other apps. No paid services. Never commit secrets. For recovery inspect branch HEAD and workflow results before retrying a write. Last verified code baseline above; this document is a status checkpoint, not production approval.

## Learning milestone
CI #77 passed at 2a596ce. 24 provisional lessons, 18 generators. New local account-scoped formative history, diagnostic, concept, practice and mastery review. Pending CI and browser tests. LocalStorage only; no cloud sync, mid-session recovery, teacher configuration, integrated labs or official grades. Vercel GitHub authorization remains unresolved.

## Recovery refinement
CI #78 passed at 5e26d1c. Persist selected learning phase and suppress diagnostic answer feedback. Mid-session answers still not restored; cloud sync pending.

## Formative draft recovery
CI #79 passed at 5318c3a. Local account/lesson/phase scoped practice draft restores seed, answer, feedback and partial score; storage errors visible. Browser tests pending. LocalStorage interim, not IndexedDB/cloud sync.

## Integrated exploration
CI #80 passed at ebc029b. Added exploration phase with parameter controls for all 18 generators and SVG for circle, fraction and Pythagoras. Other topics currently numerical exploration only; dedicated visual labs and browser tests pending.

## Visual exploration expansion
CI #81 passed at 124c58c. Added number line, probability objects, mean chart and square arrays; seven dedicated visual topics. Removed unused B control for single-parameter topics. Browser verification pending.

## Visual exploration milestone 2
CI #82 passed at e6b21c8. Added percent grid, arithmetic sequence bars, square-root array and unit-price book model. Eleven visual topics; seven numerical-only topics remain. Browser verification pending.

## Core-first release strategy
CI #83 passed at 8cba939. User approved prioritizing operational core over content expansion. Retain 24 lessons, 18 generators, 11 visual topics. Full Edition remains long-term target. Added account-scoped IndexedDB progress snapshot with localStorage fallback; practice drafts remain localStorage. Browser and sync tests pending. Release requires deployment, auth, security and 36-user tests.

## Storage resilience
CI #84 passed at 9cfa56d. Progress snapshots now carry timestamps; restore chooses newer local backup over stale IndexedDB, and IndexedDB writes proceed even if localStorage fails. Browser tests pending.

## Cloud progress foundation
CI #85 passed at 87be953. Applied math_formative_progress migration to existing Supabase project. Verified RLS enabled, anon SELECT false, authenticated SELECT true, three owner policies. SQL reference in docs/sql/math_formative_progress.sql (already applied; do not rerun). Snapshot is untrusted formative data, never official scores. Client sync, revision compare-and-swap and runtime isolation tests pending. No other tables modified.

## Release-first checkpoint
Verified code 6d0c23a275a9bed1a70175a22e565411e990a782: Quality checks #95 and Hosting compatibility #1 succeeded. Root and subpath builds, manifest paths and service worker syntax passed. Account-scoped cloud progress sync uses revision compare-and-swap; teacher course draft recovery, JSON export and independent revision copies implemented. Runtime tests remain pending. Dashboard not committed. Vercel Git integration previously rejected; GitHub Pages alternative requires repository Settings > Pages > GitHub Actions. No Pages settings action exposed by connector. No production release. Browser OAuth, role isolation, 36-user test and offline tests remain release gates. Keep main unchanged. Content expansion paused at 24 lessons, 18 generators and 11 visual topics.
