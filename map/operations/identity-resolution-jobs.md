<!-- Generated file — do not edit; regenerated with the SDK. -->

# IdentityResolutionJobs — operations

Accessor: `client.identityResolutionJobs` · Source: `src/resources/identity-resolution-jobs.ts` · 3 operations · Request and error types: namespace `IdentityResolutionJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAutoMergingPreview

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAutoMergingPreview(request: IdentityResolutionJobs.GetAutoMergingPreviewRequest, options?: RequestOptions): ApiPromise<GetAutoMergingPreviewResponse, IdentityResolutionJobs.GetAutoMergingPreviewError>`
- **Wire**: `POST /domains/{DomainName}/identity-resolution-jobs/auto-merging-preview`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetAutoMergingPreviewResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `IdentityResolutionJobs.GetAutoMergingPreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IdentityResolutionJobs.GetAutoMergingPreviewRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsIdentityResolutionJobsAutoMergingPreviewRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsIdentityResolutionJobsAutoMergingPreviewRequest` | `domainsIdentityResolutionJobsAutoMergingPreviewRequestSchema` | `src/models/domains-identity-resolution-jobs-auto-merging-preview-request.ts` |
| `GetAutoMergingPreviewResponse` | `getAutoMergingPreviewResponseSchema` | `src/models/get-auto-merging-preview-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getIdentityResolutionJob

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getIdentityResolutionJob(request: IdentityResolutionJobs.GetIdentityResolutionJobRequest, options?: RequestOptions): ApiPromise<GetIdentityResolutionJobResponse, IdentityResolutionJobs.GetIdentityResolutionJobError>`
- **Wire**: `GET /domains/{DomainName}/identity-resolution-jobs/{JobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIdentityResolutionJobResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `IdentityResolutionJobs.GetIdentityResolutionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IdentityResolutionJobs.GetIdentityResolutionJobRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `jobId` | `path` | `JobId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIdentityResolutionJobResponse` | `getIdentityResolutionJobResponseSchema` | `src/models/get-identity-resolution-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listIdentityResolutionJobs

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIdentityResolutionJobs(request: IdentityResolutionJobs.ListIdentityResolutionJobsRequest, options?: RequestOptions): ApiPromise<ListIdentityResolutionJobsResponse, IdentityResolutionJobs.ListIdentityResolutionJobsError>`
- **Wire**: `GET /domains/{DomainName}/identity-resolution-jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIdentityResolutionJobsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `IdentityResolutionJobs.ListIdentityResolutionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IdentityResolutionJobs.ListIdentityResolutionJobsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIdentityResolutionJobsResponse` | `listIdentityResolutionJobsResponseSchema` | `src/models/list-identity-resolution-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

