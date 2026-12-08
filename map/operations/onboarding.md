<!-- Generated file — do not edit; regenerated with the SDK. -->

# Onboarding — operations

Accessor: `client.onboarding` · Source: `src/resources/onboarding.ts` · 6 operations · Request and error types: namespace `Onboarding`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteInstanceOnboardingJob

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteInstanceOnboardingJob(request: Onboarding.DeleteInstanceOnboardingJobRequest, options?: RequestOptions): ApiPromise<string, Onboarding.DeleteInstanceOnboardingJobError>`
- **Wire**: `DELETE /connect-instance/{connectInstanceId}/onboarding`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Onboarding.DeleteInstanceOnboardingJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"invalidStateException"` [409] `InvalidStateException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Onboarding.DeleteInstanceOnboardingJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `InvalidStateException` | `invalidStateExceptionSchema` | `src/models/invalid-state-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### deleteInstanceOnboardingJob1

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteInstanceOnboardingJob1(request: Onboarding.DeleteInstanceOnboardingJob1Request, options?: RequestOptions): ApiPromise<string, Onboarding.DeleteInstanceOnboardingJob1Error>`
- **Wire**: `DELETE /v2/connect-instance/{connectInstanceId}/onboarding`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Onboarding.DeleteInstanceOnboardingJob1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"invalidStateException"` [409] `InvalidStateException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Onboarding.DeleteInstanceOnboardingJob1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `InvalidStateException` | `invalidStateExceptionSchema` | `src/models/invalid-state-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### getInstanceOnboardingJobStatus

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInstanceOnboardingJobStatus(request: Onboarding.GetInstanceOnboardingJobStatusRequest, options?: RequestOptions): ApiPromise<GetInstanceOnboardingJobStatusResponse, Onboarding.GetInstanceOnboardingJobStatusError>`
- **Wire**: `GET /connect-instance/{connectInstanceId}/onboarding`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetInstanceOnboardingJobStatusResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Onboarding.GetInstanceOnboardingJobStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Onboarding.GetInstanceOnboardingJobStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInstanceOnboardingJobStatusResponse` | `getInstanceOnboardingJobStatusResponseSchema` | `src/models/get-instance-onboarding-job-status-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### getInstanceOnboardingJobStatus1

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInstanceOnboardingJobStatus1(request: Onboarding.GetInstanceOnboardingJobStatus1Request, options?: RequestOptions): ApiPromise<GetInstanceOnboardingJobStatusResponse, Onboarding.GetInstanceOnboardingJobStatus1Error>`
- **Wire**: `GET /v2/connect-instance/{connectInstanceId}/onboarding`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetInstanceOnboardingJobStatusResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Onboarding.GetInstanceOnboardingJobStatus1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Onboarding.GetInstanceOnboardingJobStatus1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInstanceOnboardingJobStatusResponse` | `getInstanceOnboardingJobStatusResponseSchema` | `src/models/get-instance-onboarding-job-status-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### startInstanceOnboardingJob

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startInstanceOnboardingJob(request: Onboarding.StartInstanceOnboardingJobRequest, options?: RequestOptions): ApiPromise<StartInstanceOnboardingJobResponse, Onboarding.StartInstanceOnboardingJobError>`
- **Wire**: `PUT /connect-instance/{connectInstanceId}/onboarding`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartInstanceOnboardingJobResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Onboarding.StartInstanceOnboardingJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Onboarding.StartInstanceOnboardingJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |
| `body` | `body` | `ConnectInstanceOnboardingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectInstanceOnboardingRequest` | `connectInstanceOnboardingRequestSchema` | `src/models/connect-instance-onboarding-request.ts` |
| `StartInstanceOnboardingJobResponse` | `startInstanceOnboardingJobResponseSchema` | `src/models/start-instance-onboarding-job-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### startInstanceOnboardingJob1

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startInstanceOnboardingJob1(request: Onboarding.StartInstanceOnboardingJob1Request, options?: RequestOptions): ApiPromise<StartInstanceOnboardingJobResponse, Onboarding.StartInstanceOnboardingJob1Error>`
- **Wire**: `PUT /v2/connect-instance/{connectInstanceId}/onboarding`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartInstanceOnboardingJobResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Onboarding.StartInstanceOnboardingJob1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Onboarding.StartInstanceOnboardingJob1Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |
| `body` | `body` | `V2ConnectInstanceOnboardingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ConnectInstanceOnboardingRequest` | `v2ConnectInstanceOnboardingRequestSchema` | `src/models/v2-connect-instance-onboarding-request.ts` |
| `StartInstanceOnboardingJobResponse` | `startInstanceOnboardingJobResponseSchema` | `src/models/start-instance-onboarding-job-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

