<!-- Generated file — do not edit; regenerated with the SDK. -->

# CommunicationLimitsApi — operations

Accessor: `client.communicationLimitsApi` · Source: `src/resources/communication-limits-api.ts` · 4 operations · Request and error types: namespace `CommunicationLimitsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteCampaignCommunicationLimits

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCampaignCommunicationLimits(request: CommunicationLimitsApi.DeleteCampaignCommunicationLimitsRequest, options?: RequestOptions): ApiPromise<string, CommunicationLimitsApi.DeleteCampaignCommunicationLimitsError>`
- **Wire**: `DELETE /v2/campaigns/{id}/communication-limits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CommunicationLimitsApi.DeleteCampaignCommunicationLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommunicationLimitsApi.DeleteCampaignCommunicationLimitsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `config` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### getInstanceCommunicationLimits

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInstanceCommunicationLimits(request: CommunicationLimitsApi.GetInstanceCommunicationLimitsRequest, options?: RequestOptions): ApiPromise<GetInstanceCommunicationLimitsResponse, CommunicationLimitsApi.GetInstanceCommunicationLimitsError>`
- **Wire**: `GET /v2/connect-instance/{connectInstanceId}/communication-limits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetInstanceCommunicationLimitsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CommunicationLimitsApi.GetInstanceCommunicationLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommunicationLimitsApi.GetInstanceCommunicationLimitsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetInstanceCommunicationLimitsResponse` | `getInstanceCommunicationLimitsResponseSchema` | `src/models/get-instance-communication-limits-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### putInstanceCommunicationLimits

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putInstanceCommunicationLimits(request: CommunicationLimitsApi.PutInstanceCommunicationLimitsRequest, options?: RequestOptions): ApiPromise<string, CommunicationLimitsApi.PutInstanceCommunicationLimitsError>`
- **Wire**: `PUT /v2/connect-instance/{connectInstanceId}/communication-limits`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CommunicationLimitsApi.PutInstanceCommunicationLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommunicationLimitsApi.PutInstanceCommunicationLimitsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |
| `body` | `body` | `V2ConnectInstanceCommunicationLimitsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ConnectInstanceCommunicationLimitsRequest` | `v2ConnectInstanceCommunicationLimitsRequestSchema` | `src/models/v2-connect-instance-communication-limits-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### updateCampaignCommunicationLimits

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCampaignCommunicationLimits(request: CommunicationLimitsApi.UpdateCampaignCommunicationLimitsRequest, options?: RequestOptions): ApiPromise<string, CommunicationLimitsApi.UpdateCampaignCommunicationLimitsError>`
- **Wire**: `POST /v2/campaigns/{id}/communication-limits`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CommunicationLimitsApi.UpdateCampaignCommunicationLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommunicationLimitsApi.UpdateCampaignCommunicationLimitsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V2CampaignsCommunicationLimitsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsCommunicationLimitsRequest` | `v2CampaignsCommunicationLimitsRequestSchema` | `src/models/v2-campaigns-communication-limits-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

