# Graph Report - CampusCare  (2026-12-14)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1234 nodes · 3222 edges · 52 communities (47 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c02f307f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- express
- getApiErrorMessage
- StressTrackerPage.tsx
- ProfilePage.tsx
- HelpRequestsPage.tsx
- SkillMapPage.tsx
- ai.service.ts
- CampusCareShowcase.tsx
- analytics.service.ts
- support.service.ts
- user.ts
- skill.repository.ts
- AppRoutes.tsx
- frontend/package.json
- database.ts
- moduleValidation.ts
- LostFoundPage.tsx
- realtime.server.ts
- backend/package.json
- events.service.ts
- OpportunitiesPage.tsx
- auth-responsive-smoke.mjs
- react-router-dom
- mood.service.ts
- RegisterPage.tsx
- compilerOptions
- capture-campuscare.ts
- opportunities.test.ts
- NotificationBell.tsx
- AuthContext.tsx
- compilerOptions
- dependencies
- pool
- AuthenticatedLayout.tsx
- scripts
- AppError
- stress.service.ts
- compilerOptions
- dashboard.repository.ts
- dependencies
- readability-smoke.mjs
- LandingPage.tsx
- frontend/eslint.config.js
- events-ui-smoke.mjs
- cleanupDemoUsers.ts
- useAuth
- scripts
- backend/src/types/stress.ts
- video/package.json
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `AppError` - 68 edges
2. `getApiErrorMessage()` - 60 edges
3. `express` - 41 edges
4. `react` - 35 edges
5. `PublicUser` - 33 edges
6. `useAuth()` - 33 edges
7. `HelpRequestsPage()` - 29 edges
8. `formatDate()` - 25 edges
9. `AppRoutes()` - 24 edges
10. `LostFoundPage()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `confirmSetup()` --indirect_call--> `code()`  [INFERRED]
  frontend/src/components/security/ProfileSecurityActivity.tsx → backend/src/modules/security/twoFactor.service.ts
- `disable()` --indirect_call--> `code()`  [INFERRED]
  frontend/src/components/security/ProfileSecurityActivity.tsx → backend/src/modules/security/twoFactor.service.ts
- `boolean()` --calls--> `AppError`  [EXTRACTED]
  backend/src/modules/events/events.routes.ts → backend/src/utils/httpError.ts
- `attach()` --calls--> `getApiErrorMessage()`  [EXTRACTED]
  frontend/src/pages/SkillMapPage.tsx → frontend/src/services/apiClient.ts
- `createCatalogSkill()` --calls--> `getApiErrorMessage()`  [EXTRACTED]
  frontend/src/pages/SkillMapPage.tsx → frontend/src/services/apiClient.ts

## Import Cycles
- None detected.

## Communities (52 total, 5 thin omitted)

### Community 0 - "express"
Cohesion: 0.08
Nodes (46): allowedOrigins, corsOptions, authController, dashboardController, helpRequestController, lostFoundController, moodController, notificationController (+38 more)

### Community 1 - "getApiErrorMessage"
Cohesion: 0.05
Nodes (62): AiUsage(), AnalyticsPanel(), BarChart(), labels, SupportUsage(), titles, PageHeader(), PageHeaderProps (+54 more)

### Community 2 - "StressTrackerPage.tsx"
Cohesion: 0.09
Nodes (50): AttentionBoard(), BalanceChart(), DistributionChart(), dominantMood(), EmptyState(), Guidance(), Hero(), Icon() (+42 more)

### Community 3 - "ProfilePage.tsx"
Cohesion: 0.10
Nodes (46): EmptyState(), EmptyStateIcon, EmptyStateProps, iconPaths, AdminDashboard(), colors, DashboardPage(), dominantMood() (+38 more)

### Community 4 - "HelpRequestsPage.tsx"
Cohesion: 0.09
Nodes (45): SupportChat(), LoadingStyles(), PageLoadingState(), SkeletonBlock(), SkeletonCard(), SkeletonChart(), SkeletonHero(), SkeletonList() (+37 more)

### Community 5 - "SkillMapPage.tsx"
Cohesion: 0.09
Nodes (40): AddSkillPanel(), attach(), createCatalogSkill(), availabilityValues, CategoryChart(), categoryIcon(), CheckResult, CheckStatus (+32 more)

### Community 6 - "ai.service.ts"
Cohesion: 0.11
Nodes (27): env, jwtSecret, nodeEnv, NodeEnvironment, aiError(), modeInstruction(), SYSTEM_INSTRUCTIONS, createAiProvider() (+19 more)

### Community 7 - "CampusCareShowcase.tsx"
Cohesion: 0.07
Nodes (37): description, devDependencies, playwright@^1.65.1, remotion@^4.0.543, @remotion/cli@^4.0.543, name, private, scripts (+29 more)

### Community 8 - "analytics.service.ts"
Cohesion: 0.10
Nodes (28): analyticsRepository, Row, analyticsService, assertAnalyticsRole(), calculateAiSuccessRate(), heatmap(), number(), points() (+20 more)

### Community 9 - "support.service.ts"
Cohesion: 0.09
Nodes (27): mapSupportMessage(), Row, supportRepository, actor(), authorized(), sends, conversation, mentor (+19 more)

### Community 10 - "user.ts"
Cohesion: 0.09
Nodes (20): declined, leader, member, pending, unrelated, AuditListInput, auditRepository, Row (+12 more)

### Community 11 - "skill.repository.ts"
Cohesion: 0.08
Nodes (24): SupportConversation, SupportMessage, SupportParticipantRole, SupportStatus, notificationRepository, NotificationRow, SkillRow, StudentCardRow (+16 more)

### Community 12 - "AppRoutes.tsx"
Cohesion: 0.15
Nodes (25): AuthActionIcon, AuthTopAction(), AuthTopActionStyles(), iconPaths, CampusCareLogoMark(), ButtonSpinner(), ForbiddenPage(), ForgotPasswordPage() (+17 more)

### Community 13 - "frontend/package.json"
Cohesion: 0.09
Nodes (28): @eslint/js@^9.17.0, typescript@^5.7.2, typescript-eslint@^8.19.1, @eslint/js, typescript, typescript-eslint, devDependencies, autoprefixer@^10.4.20 (+20 more)

### Community 14 - "database.ts"
Cohesion: 0.10
Nodes (19): app, DatabaseStatus, getDatabaseStatus(), logDatabaseError(), queryDatabase(), testDatabaseConnection(), errorHandler(), adminUsersRepository (+11 more)

### Community 15 - "moduleValidation.ts"
Cohesion: 0.12
Nodes (23): readConversationUpdate(), code(), lostFoundRepository, LostFoundRow, itemStatuses, itemTypes, lostFoundService, admin (+15 more)

### Community 16 - "LostFoundPage.tsx"
Cohesion: 0.16
Nodes (27): DetailPanel(), EmptyState(), Filters(), Guidance(), Hero(), Icon(), IconName, iconPaths (+19 more)

### Community 17 - "realtime.server.ts"
Cohesion: 0.15
Nodes (22): eventsService, supportService, conversationRoom(), emitToConversation(), emitToRole(), emitToUser(), registerRealtimeServer(), roleRoom() (+14 more)

### Community 18 - "backend/package.json"
Cohesion: 0.10
Nodes (26): devDependencies, eslint@^9.17.0, tsx@^4.19.2, @types/bcrypt@^5.0.2, @types/cors@^2.8.17, @types/express@^4.17.21, @types/jsonwebtoken@^9.0.10, @types/node@^22.10.5 (+18 more)

### Community 19 - "events.service.ts"
Cohesion: 0.15
Nodes (17): fail(), openEvent(), requireAdmin(), requireStudent(), selectedSkills(), admin, applicant, input (+9 more)

### Community 20 - "OpportunitiesPage.tsx"
Cohesion: 0.20
Nodes (22): date(), EventCard(), EventForm(), submit(), ExternalLinkIcon(), Field(), OpportunitiesDashboardCard(), OpportunitiesPage() (+14 more)

### Community 21 - "auth-responsive-smoke.mjs"
Cohesion: 0.10
Nodes (12): output, records, output, paths, profile, requestedWidths, stats, viewports (+4 more)

### Community 22 - "react-router-dom"
Cohesion: 0.17
Nodes (13): App(), ScrollToTop(), ThemeToggle(), ChoiceIcon(), ThemeWelcome(), storedTheme(), Theme, ThemeContext (+5 more)

### Community 23 - "mood.service.ts"
Cohesion: 0.15
Nodes (11): auditService, moodRepository, MoodRow, MoodSummaryRow, profileRepository, moodValues, MoodRecord, MoodState (+3 more)

### Community 24 - "RegisterPage.tsx"
Cohesion: 0.16
Nodes (14): CampusCareLogoMarkProps, emptyForm(), studyYears, supportInterests, initialProfile(), RegisterIcon(), RegisterIconName, registerIconPaths (+6 more)

### Community 25 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+10 more)

### Community 26 - "capture-campuscare.ts"
Cohesion: 0.16
Nodes (17): assertCaptureContent(), base, captures, credentials, ensureThemePreference(), envResult, firstVisible(), gotoShot() (+9 more)

### Community 27 - "opportunities.test.ts"
Cohesion: 0.26
Nodes (13): opportunityCatalog, preservedUniversityKey, preservedUniversityTitle, seedOpportunities(), archivedTag, demoTag, eventMetadata(), eventTags() (+5 more)

### Community 28 - "NotificationBell.tsx"
Cohesion: 0.14
Nodes (10): BellIcon(), iconPaths, NotificationBell(), timeLabel(), typeColors, notificationService, listeners, realtimeService (+2 more)

### Community 29 - "AuthContext.tsx"
Cohesion: 0.22
Nodes (15): AuthContext, AuthContextValue, AuthProvider(), handleSubmit(), AUTH_INVALID_EVENT, clearStoredToken(), getStoredToken(), storeToken() (+7 more)

### Community 30 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib (+9 more)

### Community 31 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, cors@^2.8.5, dotenv@^16.4.7, express@^4.21.2, jsonwebtoken@^9.0.2, openai@^6.48.0, otplib@^13.5.0, pdfkit@^0.19.1 (+9 more)

### Community 32 - "pool"
Cohesion: 0.16
Nodes (10): bcrypt@^5.1.1, pool, migrationFiles, admin, DemoRole, demoUsers, seedDemoData(), upsertDemoUser() (+2 more)

### Community 33 - "AuthenticatedLayout.tsx"
Cohesion: 0.20
Nodes (12): AuthenticatedLayout(), iconPaths, initials(), mobileBottomItems, NavIcon(), NavIconName, navigationGroups, NavItem (+4 more)

### Community 34 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, cleanup:demo-users, dev, lint, migrate, migrate:notifications, seed (+4 more)

### Community 35 - "AppError"
Cohesion: 0.26
Nodes (9): notFoundHandler(), assertAdminIsAuthorized(), createAuthResponse(), toPublicUser(), optionalDateString(), AppError, validateForgotPasswordPayload(), validateLoginPayload() (+1 more)

### Community 36 - "stress.service.ts"
Cohesion: 0.23
Nodes (7): stressRepository, StressRow, StressSummaryRow, stressService, record, student, requireIntegerRange()

### Community 37 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, module, moduleResolution, outDir, rootDir, skipLibCheck (+3 more)

### Community 38 - "dashboard.repository.ts"
Cohesion: 0.25
Nodes (6): ActivityRow, AverageRow, CountRow, dashboardRepository, MoodCountRow, canViewGlobalRecords()

### Community 39 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, axios@^1.7.9, react@^19.0.0, react-dom@^19.0.0, react-router-dom@^7.1.1, socket.io-client@^4.8.3, axios, react-dom (+1 more)

### Community 40 - "readability-smoke.mjs"
Cohesion: 0.22
Nodes (8): event, failures, output, records, results, stats, team, unique

### Community 41 - "LandingPage.tsx"
Cohesion: 0.25
Nodes (8): Icon(), IconName, iconPaths, LandingPage(), modules, problems, roles, steps

### Community 42 - "frontend/eslint.config.js"
Cohesion: 0.29
Nodes (4): eslint-plugin-react-hooks@^5.1.0, eslint-plugin-react-refresh@^0.4.16, eslint-plugin-react-hooks, eslint-plugin-react-refresh

### Community 43 - "events-ui-smoke.mjs"
Cohesion: 0.25
Nodes (7): event, members, messages, output, showcaseEvents, team, user

### Community 44 - "cleanupDemoUsers.ts"
Cohesion: 0.43
Nodes (6): cleanupDemoUsers(), deleteRowsForRemovedUsers(), RequiredUser, requiredUsers, tableExists(), upsertRequiredUser()

### Community 45 - "useAuth"
Cohesion: 0.43
Nodes (5): useAuth(), NotFoundPage(), PathIllustration(), ProtectedRoute(), ProtectedRouteProps

### Community 46 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `getApiErrorMessage()` connect `getApiErrorMessage` to `StressTrackerPage.tsx`, `ProfilePage.tsx`, `HelpRequestsPage.tsx`, `SkillMapPage.tsx`, `AppRoutes.tsx`, `LostFoundPage.tsx`, `OpportunitiesPage.tsx`, `RegisterPage.tsx`, `AuthContext.tsx`?**
  _High betweenness centrality (0.291) - this node is a cross-community bridge._
- **Should `express` be split into smaller, more focused modules?**
  _Cohesion score 0.07588075880758807 - nodes in this community are weakly interconnected._
- **Why does `code()` connect `moduleValidation.ts` to `getApiErrorMessage`, `user.ts`, `AppError`?**
  _High betweenness centrality (0.279) - this node is a cross-community bridge._
- **Should `getApiErrorMessage` be split into smaller, more focused modules?**
  _Cohesion score 0.053164556962025315 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `express`, `stress.service.ts`, `ai.service.ts`, `analytics.service.ts`, `support.service.ts`, `user.ts`, `skill.repository.ts`, `database.ts`, `moduleValidation.ts`, `realtime.server.ts`, `events.service.ts`, `opportunities.test.ts`?**
  _High betweenness centrality (0.221) - this node is a cross-community bridge._
- **Should `StressTrackerPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0853302162478083 - nodes in this community are weakly interconnected._
- **Should `ProfilePage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1003921568627451 - nodes in this community are weakly interconnected._