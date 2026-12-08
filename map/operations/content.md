<!-- Generated file — do not edit; regenerated with the SDK. -->

# Content — operations

Accessor: `client.content` · Source: `src/resources/content.ts` · 3 operations · Request and error types: namespace `Content`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### updateContactFlowContent

- **Signature**: `updateContactFlowContent(request: Content.UpdateContactFlowContentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Content.UpdateContactFlowContentError>`
- **Wire**: `POST /contact-flows/{InstanceId}/{ContactFlowId}/content`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Content.UpdateContactFlowContentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidContactFlowException"` [400] `InvalidContactFlowException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Content.UpdateContactFlowContentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowId` | `path` | `ContactFlowId` | `string` | yes |
| `body` | `body` | — | `ContactFlowsContentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowsContentRequest` | `contactFlowsContentRequestSchema` | `src/models/contact-flows-content-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidContactFlowException` | `invalidContactFlowExceptionSchema` | `src/models/invalid-contact-flow-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateContactFlowModuleContent

- **Signature**: `updateContactFlowModuleContent(request: Content.UpdateContactFlowModuleContentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Content.UpdateContactFlowModuleContentError>`
- **Wire**: `POST /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/content`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Content.UpdateContactFlowModuleContentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidContactFlowModuleException"` [400] `InvalidContactFlowModuleException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Content.UpdateContactFlowModuleContentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowModuleId` | `path` | `ContactFlowModuleId` | `string` | yes |
| `body` | `body` | — | `ContactFlowModulesContentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowModulesContentRequest` | `contactFlowModulesContentRequestSchema` | `src/models/contact-flow-modules-content-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidContactFlowModuleException` | `invalidContactFlowModuleExceptionSchema` | `src/models/invalid-contact-flow-module-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateMetricContent

- **Signature**: `updateMetricContent(request: Content.UpdateMetricContentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Content.UpdateMetricContentError>`
- **Wire**: `POST /metrics/definitions/{InstanceId}/{MetricId}/content`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Content.UpdateMetricContentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Content.UpdateMetricContentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `metricId` | `path` | `MetricId` | `string` | yes |
| `body` | `body` | — | `MetricsDefinitionsContentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetricsDefinitionsContentRequest` | `metricsDefinitionsContentRequestSchema` | `src/models/metrics-definitions-content-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

