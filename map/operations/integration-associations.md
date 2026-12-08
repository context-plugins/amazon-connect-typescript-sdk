<!-- Generated file — do not edit; regenerated with the SDK. -->

# IntegrationAssociations — operations

Accessor: `client.integrationAssociations` · Source: `src/resources/integration-associations.ts` · 3 operations · Request and error types: namespace `IntegrationAssociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIntegrationAssociation

- **Signature**: `createIntegrationAssociation(request: IntegrationAssociations.CreateIntegrationAssociationRequest, options?: RequestOptions): ApiPromise<CreateIntegrationAssociationResponse, IntegrationAssociations.CreateIntegrationAssociationError>`
- **Wire**: `PUT /instance/{InstanceId}/integration-associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIntegrationAssociationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `IntegrationAssociations.CreateIntegrationAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationAssociations.CreateIntegrationAssociationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceIntegrationAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceIntegrationAssociationsRequest` | `instanceIntegrationAssociationsRequestSchema` | `src/models/instance-integration-associations-request.ts` |
| `CreateIntegrationAssociationResponse` | `createIntegrationAssociationResponseSchema` | `src/models/create-integration-association-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteIntegrationAssociation

- **Signature**: `deleteIntegrationAssociation(request: IntegrationAssociations.DeleteIntegrationAssociationRequest, options?: RequestOptions): ApiPromise<string, IntegrationAssociations.DeleteIntegrationAssociationError>`
- **Wire**: `DELETE /instance/{InstanceId}/integration-associations/{IntegrationAssociationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `IntegrationAssociations.DeleteIntegrationAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationAssociations.DeleteIntegrationAssociationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `integrationAssociationId` | `path` | `IntegrationAssociationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listIntegrationAssociations

- **Signature**: `listIntegrationAssociations(request: IntegrationAssociations.ListIntegrationAssociationsRequest, options?: RequestOptions): ApiPromise<ListIntegrationAssociationsResponse, IntegrationAssociations.ListIntegrationAssociationsError>`
- **Wire**: `GET /instance/{InstanceId}/integration-associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIntegrationAssociationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `IntegrationAssociations.ListIntegrationAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IntegrationAssociations.ListIntegrationAssociationsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `integrationType` | `query` | — | `IntegrationTypeListIntegrationAssociations` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `integrationArn` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntegrationTypeListIntegrationAssociations` | `integrationTypeListIntegrationAssociationsSchema` | `src/models/integration-type-list-integration-associations.ts` |
| `ListIntegrationAssociationsResponse` | `listIntegrationAssociationsResponseSchema` | `src/models/list-integration-associations-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

