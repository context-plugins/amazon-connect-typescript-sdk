<!-- Generated file — do not edit; regenerated with the SDK. -->

# Config — operations

Accessor: `client.config` · Source: `src/resources/config.ts` · 6 operations · Request and error types: namespace `Config`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteConnectInstanceConfig

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteConnectInstanceConfig(request: Config.DeleteConnectInstanceConfigRequest, options?: RequestOptions): ApiPromise<string, Config.DeleteConnectInstanceConfigError>`
- **Wire**: `DELETE /connect-instance/{connectInstanceId}/config`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Config.DeleteConnectInstanceConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"invalidStateException"` [409] `InvalidStateException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.DeleteConnectInstanceConfigRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `InvalidStateException` | `invalidStateExceptionSchema` | `src/models/invalid-state-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### deleteConnectInstanceConfigAmazonConnectServiceConfigApi

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteConnectInstanceConfigAmazonConnectServiceConfigApi(request: Config.DeleteConnectInstanceConfigAmazonConnectServiceConfigApiRequest, options?: RequestOptions): ApiPromise<string, Config.DeleteConnectInstanceConfigAmazonConnectServiceConfigApiError>`
- **Wire**: `DELETE /v2/connect-instance/{connectInstanceId}/config`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Config.DeleteConnectInstanceConfigAmazonConnectServiceConfigApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"invalidStateException"` [409] `InvalidStateException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.DeleteConnectInstanceConfigAmazonConnectServiceConfigApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |
| `campaignDeletionPolicy` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `InvalidStateException` | `invalidStateExceptionSchema` | `src/models/invalid-state-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### getConnectInstanceConfig

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getConnectInstanceConfig(request: Config.GetConnectInstanceConfigRequest, options?: RequestOptions): ApiPromise<GetConnectInstanceConfigResponse, Config.GetConnectInstanceConfigError>`
- **Wire**: `GET /connect-instance/{connectInstanceId}/config`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectInstanceConfigResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Config.GetConnectInstanceConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.GetConnectInstanceConfigRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectInstanceConfigResponse` | `getConnectInstanceConfigResponseSchema` | `src/models/get-connect-instance-config-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### getConnectInstanceConfig1

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getConnectInstanceConfig1(request: Config.GetConnectInstanceConfig1Request, options?: RequestOptions): ApiPromise<GetConnectInstanceConfigResponse, Config.GetConnectInstanceConfig1Error>`
- **Wire**: `GET /v2/connect-instance/{connectInstanceId}/config`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectInstanceConfigResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Config.GetConnectInstanceConfig1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.GetConnectInstanceConfig1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectInstanceConfigResponse` | `getConnectInstanceConfigResponseSchema` | `src/models/get-connect-instance-config-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### updateQuickConnectConfig

- **Signature**: `updateQuickConnectConfig(request: Config.UpdateQuickConnectConfigRequest, options?: RequestOptions): ApiPromise<string, Config.UpdateQuickConnectConfigError>`
- **Wire**: `POST /quick-connects/{InstanceId}/{QuickConnectId}/config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Config.UpdateQuickConnectConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.UpdateQuickConnectConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `quickConnectId` | `path` | `QuickConnectId` | `string` | yes |
| `body` | `body` | — | `QuickConnectsConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QuickConnectsConfigRequest` | `quickConnectsConfigRequestSchema` | `src/models/quick-connects-config-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateUserConfig

- **Signature**: `updateUserConfig(request: Config.UpdateUserConfigRequest, options?: RequestOptions): ApiPromise<string, Config.UpdateUserConfigError>`
- **Wire**: `POST /users/{InstanceId}/{UserId}/config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Config.UpdateUserConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conditionalOperationFailedException"` [409] `ConditionalOperationFailedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.UpdateUserConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userId` | `path` | `UserId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `UsersConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersConfigRequest` | `usersConfigRequestSchema` | `src/models/users-config-request.ts` |
| `ConditionalOperationFailedException` | `conditionalOperationFailedExceptionSchema` | `src/models/conditional-operation-failed-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

