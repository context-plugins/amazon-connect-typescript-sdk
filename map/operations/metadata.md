<!-- Generated file — do not edit; regenerated with the SDK. -->

# Metadata — operations

Accessor: `client.metadata` · Source: `src/resources/metadata.ts` · 6 operations · Request and error types: namespace `Metadata`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### updateContactFlowMetadata

- **Signature**: `updateContactFlowMetadata(request: Metadata.UpdateContactFlowMetadataRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Metadata.UpdateContactFlowMetadataError>`
- **Wire**: `POST /contact-flows/{InstanceId}/{ContactFlowId}/metadata`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metadata.UpdateContactFlowMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metadata.UpdateContactFlowMetadataRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowId` | `path` | `ContactFlowId` | `string` | yes |
| `body` | `body` | — | `ContactFlowsMetadataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowsMetadataRequest` | `contactFlowsMetadataRequestSchema` | `src/models/contact-flows-metadata-request.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateContactFlowModuleMetadata

- **Signature**: `updateContactFlowModuleMetadata(request: Metadata.UpdateContactFlowModuleMetadataRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Metadata.UpdateContactFlowModuleMetadataError>`
- **Wire**: `POST /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/metadata`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metadata.UpdateContactFlowModuleMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metadata.UpdateContactFlowModuleMetadataRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowModuleId` | `path` | `ContactFlowModuleId` | `string` | yes |
| `body` | `body` | — | `ContactFlowModulesMetadataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowModulesMetadataRequest` | `contactFlowModulesMetadataRequestSchema` | `src/models/contact-flow-modules-metadata-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateMetricMetadata

- **Signature**: `updateMetricMetadata(request: Metadata.UpdateMetricMetadataRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Metadata.UpdateMetricMetadataError>`
- **Wire**: `POST /metrics/definitions/{InstanceId}/{MetricId}/metadata`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metadata.UpdateMetricMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metadata.UpdateMetricMetadataRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `metricId` | `path` | `MetricId` | `string` | yes |
| `body` | `body` | — | `MetricsDefinitionsMetadataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetricsDefinitionsMetadataRequest` | `metricsDefinitionsMetadataRequestSchema` | `src/models/metrics-definitions-metadata-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updatePhoneNumberMetadata

- **Signature**: `updatePhoneNumberMetadata(request: Metadata.UpdatePhoneNumberMetadataRequest, options?: RequestOptions): ApiPromise<string, Metadata.UpdatePhoneNumberMetadataError>`
- **Wire**: `PUT /phone-number/{PhoneNumberId}/metadata`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metadata.UpdatePhoneNumberMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metadata.UpdatePhoneNumberMetadataRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `phoneNumberId` | `path` | `PhoneNumberId` | `string` | yes |
| `body` | `body` | — | `PhoneNumberMetadataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneNumberMetadataRequest` | `phoneNumberMetadataRequestSchema` | `src/models/phone-number-metadata-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateViewMetadata

- **Signature**: `updateViewMetadata(request: Metadata.UpdateViewMetadataRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Metadata.UpdateViewMetadataError>`
- **Wire**: `POST /views/{InstanceId}/{ViewId}/metadata`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metadata.UpdateViewMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metadata.UpdateViewMetadataRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `viewId` | `path` | `ViewId` | `string` | yes |
| `body` | `body` | — | `ViewsMetadataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ViewsMetadataRequest` | `viewsMetadataRequestSchema` | `src/models/views-metadata-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateWorkspaceMetadata

- **Signature**: `updateWorkspaceMetadata(request: Metadata.UpdateWorkspaceMetadataRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Metadata.UpdateWorkspaceMetadataError>`
- **Wire**: `POST /workspaces/{InstanceId}/{WorkspaceId}/metadata`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metadata.UpdateWorkspaceMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metadata.UpdateWorkspaceMetadataRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `body` | `body` | — | `WorkspacesMetadataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesMetadataRequest` | `workspacesMetadataRequestSchema` | `src/models/workspaces-metadata-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

