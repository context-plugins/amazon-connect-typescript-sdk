<!-- Generated file — do not edit; regenerated with the SDK. -->

# FlowAssociations — operations

Accessor: `client.flowAssociations` · Source: `src/resources/flow-associations.ts` · 3 operations · Request and error types: namespace `FlowAssociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateFlow

- **Signature**: `associateFlow(request: FlowAssociations.AssociateFlowRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, FlowAssociations.AssociateFlowError>`
- **Wire**: `PUT /flow-associations/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FlowAssociations.AssociateFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FlowAssociations.AssociateFlowRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `FlowAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FlowAssociationsRequest` | `flowAssociationsRequestSchema` | `src/models/flow-associations-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateFlow

- **Signature**: `disassociateFlow(request: FlowAssociations.DisassociateFlowRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, FlowAssociations.DisassociateFlowError>`
- **Wire**: `DELETE /flow-associations/{InstanceId}/{ResourceId}/{ResourceType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FlowAssociations.DisassociateFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FlowAssociations.DisassociateFlowRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `resourceId` | `path` | `ResourceId` | `string` | yes |
| `resourceType` | `path` | `ResourceType` | `ResourceTypeVariantJuscbe` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeVariantJuscbe` | `resourceTypeVariantJuscbeSchema` | `src/models/resource-type-variant-juscbe.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getFlowAssociation

- **Signature**: `getFlowAssociation(request: FlowAssociations.GetFlowAssociationRequest, options?: RequestOptions): ApiPromise<GetFlowAssociationResponse, FlowAssociations.GetFlowAssociationError>`
- **Wire**: `GET /flow-associations/{InstanceId}/{ResourceId}/{ResourceType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFlowAssociationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FlowAssociations.GetFlowAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FlowAssociations.GetFlowAssociationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `resourceId` | `path` | `ResourceId` | `string` | yes |
| `resourceType` | `path` | `ResourceType` | `ResourceTypeVariantJuscbe` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeVariantJuscbe` | `resourceTypeVariantJuscbeSchema` | `src/models/resource-type-variant-juscbe.ts` |
| `GetFlowAssociationResponse` | `getFlowAssociationResponseSchema` | `src/models/get-flow-association-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

