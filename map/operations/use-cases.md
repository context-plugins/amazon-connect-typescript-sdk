<!-- Generated file — do not edit; regenerated with the SDK. -->

# UseCases — operations

Accessor: `client.useCases` · Source: `src/resources/use-cases.ts` · 3 operations · Request and error types: namespace `UseCases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createUseCase

- **Signature**: `createUseCase(request: UseCases.CreateUseCaseRequest, options?: RequestOptions): ApiPromise<CreateUseCaseResponse, UseCases.CreateUseCaseError>`
- **Wire**: `PUT /instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateUseCaseResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `UseCases.CreateUseCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UseCases.CreateUseCaseRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `integrationAssociationId` | `path` | `IntegrationAssociationId` | `string` | yes |
| `body` | `body` | — | `InstanceIntegrationAssociationsUseCasesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceIntegrationAssociationsUseCasesRequest` | `instanceIntegrationAssociationsUseCasesRequestSchema` | `src/models/instance-integration-associations-use-cases-request.ts` |
| `CreateUseCaseResponse` | `createUseCaseResponseSchema` | `src/models/create-use-case-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteUseCase

- **Signature**: `deleteUseCase(request: UseCases.DeleteUseCaseRequest, options?: RequestOptions): ApiPromise<string, UseCases.DeleteUseCaseError>`
- **Wire**: `DELETE /instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases/{UseCaseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `UseCases.DeleteUseCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UseCases.DeleteUseCaseRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `integrationAssociationId` | `path` | `IntegrationAssociationId` | `string` | yes |
| `useCaseId` | `path` | `UseCaseId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listUseCases

- **Signature**: `listUseCases(request: UseCases.ListUseCasesRequest, options?: RequestOptions): ApiPromise<ListUseCasesResponse, UseCases.ListUseCasesError>`
- **Wire**: `GET /instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListUseCasesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `UseCases.ListUseCasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UseCases.ListUseCasesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `integrationAssociationId` | `path` | `IntegrationAssociationId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListUseCasesResponse` | `listUseCasesResponseSchema` | `src/models/list-use-cases-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

