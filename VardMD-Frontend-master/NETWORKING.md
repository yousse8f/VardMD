## Networking & Data Fetching in VardMD Frontend

This app uses **TanStack Query** plus a lightweight **`fetch`-based API client** for all network requests.

### Core pieces

- `src/lib/queryClient.ts` – shared `QueryClient` with sensible defaults (retries, stale time, refetch behavior).
- `src/main.tsx` – wraps the app in `QueryClientProvider` and enables `ReactQueryDevtools` in all environments.
- `src/lib/api/config.ts` – central place for:
  - `API_BASE_URL` (via `VITE_API_BASE_URL` or a sane default)
  - Attaching auth headers from `localStorage`
- `src/lib/api/client.ts` – thin wrapper around `fetch` that:
  - Builds full URLs from `API_BASE_URL`
  - Merges default + per-request headers
  - Parses JSON/text responses
  - Normalizes errors into a shared `ApiErrorShape`
  - Adds dev-only logging via `console.debug("[apiRequest]", …)`

### Domain-specific API helpers

Place resource-specific helpers in `src/lib/api/`:

- `auth.ts` – e.g. `fetchCurrentUser` using `/auth/me`
- `dashboard.ts` – e.g. `fetchDashboardSummary(role)` using `/dashboard/summary`

These helpers should:

- Call `apiRequest<T>()`
- Handle both raw payloads and wrapped `ApiResponse<T>` shapes
- Throw normalized errors if the backend indicates failure

### React Query hooks

Use hooks under `src/hooks/api/` to connect React components to the API:

- `useCurrentUser` – wraps `fetchCurrentUser` with query key `queryKeys.currentUser`
- `useDashboardSummary(role)` – wraps `fetchDashboardSummary(role)` with query key `queryKeys.dashboardSummary(role)`
- `src/lib/queryKeys.ts` centralizes all query keys

Hook conventions:

- Always provide a stable `queryKey`
- Use `enabled` for dependent queries (e.g. wait for a `role` or `id`)
- Let TanStack Query manage caching, refetching, and background updates

### UI patterns for loading/error/empty states

- `src/components/api/ApiStates.tsx` provides:
  - `ApiLoader` – standard loading spinner + message
  - `ApiError` – normalized error display with optional retry handler
  - `EmptyState` – consistent “no data” presentations

Example (see `PatientDashboard`):

- Use `useDashboardSummary("patient")`
- Render `ApiLoader` while `isLoading`
- Render `ApiError` on `error` with `onRetry={refetch}`
- Render cards when `data` is available

### Adding a new endpoint

1. **Create an API helper**
   - Add a function in `src/lib/api/<resource>.ts` that calls `apiRequest<T>()`.
2. **Register a query key**
   - Extend `src/lib/queryKeys.ts` with a descriptive key, e.g. `patientDetails(id)`.
3. **Create a hook**
   - Add `src/hooks/api/usePatientDetails.ts` using `useQuery` with the key and helper.
4. **Use in components**
   - In your component, consume `data`, `isLoading`, and `error` with `ApiLoader`/`ApiError`/`EmptyState` as needed.

This pattern keeps networking **centralized, typed, and testable**, while giving components a simple, declarative data interface.



