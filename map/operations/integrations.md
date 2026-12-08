<!-- Generated file — do not edit; regenerated with the SDK. -->

# Integrations — operations

Accessor: `client.integrations` · Source: `src/resources/integrations.ts` · 8 operations · Request and error types: namespace `Integrations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteConnectInstanceIntegration

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteConnectInstanceIntegration(request: Integrations.DeleteConnectInstanceIntegrationRequest, options?: RequestOptions): ApiPromise<string, Integrations.DeleteConnectInstanceIntegrationError>`
- **Wire**: `POST /v2/connect-instance/{connectInstanceId}/integrations/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Integrations.DeleteConnectInstanceIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.DeleteConnectInstanceIntegrationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |
| `body` | `body` | `V2ConnectInstanceIntegrationsDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ConnectInstanceIntegrationsDeleteRequest` | `v2ConnectInstanceIntegrationsDeleteRequestSchema` | `src/models/v2-connect-instance-integrations-delete-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### deleteIntegration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteIntegration(request: Integrations.DeleteIntegrationRequest, options?: RequestOptions): ApiPromise<DeleteIntegrationResponse, Integrations.DeleteIntegrationError>`
- **Wire**: `POST /domains/{DomainName}/integrations/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteIntegrationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Integrations.DeleteIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.DeleteIntegrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsIntegrationsDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsIntegrationsDeleteRequest` | `domainsIntegrationsDeleteRequestSchema` | `src/models/domains-integrations-delete-request.ts` |
| `DeleteIntegrationResponse` | `deleteIntegrationResponseSchema` | `src/models/delete-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getIntegration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getIntegration(request: Integrations.GetIntegrationRequest, options?: RequestOptions): ApiPromise<GetIntegrationResponse, Integrations.GetIntegrationError>`
- **Wire**: `POST /domains/{DomainName}/integrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetIntegrationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Integrations.GetIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.GetIntegrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsIntegrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsIntegrationsRequest` | `domainsIntegrationsRequestSchema` | `src/models/domains-integrations-request.ts` |
| `GetIntegrationResponse` | `getIntegrationResponseSchema` | `src/models/get-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAccountIntegrations

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAccountIntegrations(request?: Integrations.ListAccountIntegrationsRequest, options?: RequestOptions): ApiPromise<ListAccountIntegrationsResponse, Integrations.ListAccountIntegrationsError>`
- **Wire**: `POST /integrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAccountIntegrationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Integrations.ListAccountIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.ListAccountIntegrationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |
| `includeHidden` | `query` | `include-hidden` | `boolean` | no |
| `body` | `body` | — | `IntegrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntegrationsRequest` | `integrationsRequestSchema` | `src/models/integrations-request.ts` |
| `ListAccountIntegrationsResponse` | `listAccountIntegrationsResponseSchema` | `src/models/list-account-integrations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listConnectInstanceIntegrations

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listConnectInstanceIntegrations(request: Integrations.ListConnectInstanceIntegrationsRequest, options?: RequestOptions): ApiPromise<ListConnectInstanceIntegrationsResponse, Integrations.ListConnectInstanceIntegrationsError>`
- **Wire**: `GET /v2/connect-instance/{connectInstanceId}/integrations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListConnectInstanceIntegrationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Integrations.ListConnectInstanceIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.ListConnectInstanceIntegrationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConnectInstanceIntegrationsResponse` | `listConnectInstanceIntegrationsResponseSchema` | `src/models/list-connect-instance-integrations-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### listIntegrations

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIntegrations(request: Integrations.ListIntegrationsRequest, options?: RequestOptions): ApiPromise<ListIntegrationsResponse, Integrations.ListIntegrationsError>`
- **Wire**: `GET /domains/{DomainName}/integrations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIntegrationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Integrations.ListIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.ListIntegrationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |
| `includeHidden` | `query` | `include-hidden` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIntegrationsResponse` | `listIntegrationsResponseSchema` | `src/models/list-integrations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putConnectInstanceIntegration

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putConnectInstanceIntegration(request: Integrations.PutConnectInstanceIntegrationRequest, options?: RequestOptions): ApiPromise<string, Integrations.PutConnectInstanceIntegrationError>`
- **Wire**: `PUT /v2/connect-instance/{connectInstanceId}/integrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Integrations.PutConnectInstanceIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.PutConnectInstanceIntegrationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `connectInstanceId` | `path` | `string` | yes |
| `body` | `body` | `V2ConnectInstanceIntegrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ConnectInstanceIntegrationsRequest` | `v2ConnectInstanceIntegrationsRequestSchema` | `src/models/v2-connect-instance-integrations-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### putIntegration

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putIntegration(request: Integrations.PutIntegrationRequest, options?: RequestOptions): ApiPromise<PutIntegrationResponse, Integrations.PutIntegrationError>`
- **Wire**: `PUT /domains/{DomainName}/integrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutIntegrationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Integrations.PutIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integrations.PutIntegrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsIntegrationsRequestPutIntegration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsIntegrationsRequestPutIntegration` | `domainsIntegrationsRequestPutIntegrationSchema` | `src/models/domains-integrations-request-put-integration.ts` |
| `PutIntegrationResponse` | `putIntegrationResponseSchema` | `src/models/put-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

