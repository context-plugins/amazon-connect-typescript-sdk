<!-- Generated file — do not edit; regenerated with the SDK. -->

# Start — operations

Accessor: `client.start` · Source: `src/resources/start.ts` · 3 operations · Request and error types: namespace `Start`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### startCampaign

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startCampaign(request: Start.StartCampaignRequest, options?: RequestOptions): ApiPromise<string, Start.StartCampaignError>`
- **Wire**: `POST /campaigns/{id}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Start.StartCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Start.StartCampaignRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### startCampaign1

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startCampaign1(request: Start.StartCampaign1Request, options?: RequestOptions): ApiPromise<string, Start.StartCampaign1Error>`
- **Wire**: `POST /v2/campaigns/{id}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Start.StartCampaign1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Start.StartCampaign1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### startRecommender

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startRecommender(request: Start.StartRecommenderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Start.StartRecommenderError>`
- **Wire**: `PUT /domains/{DomainName}/recommenders/{RecommenderName}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Start.StartRecommenderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Start.StartRecommenderRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `recommenderName` | `path` | `RecommenderName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

