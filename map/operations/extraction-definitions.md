<!-- Generated file — do not edit; regenerated with the SDK. -->

# ExtractionDefinitions — operations

Accessor: `client.extractionDefinitions` · Source: `src/resources/extraction-definitions.ts` · 5 operations · Request and error types: namespace `ExtractionDefinitions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createExtractionDefinition

- **Signature**: `createExtractionDefinition(request: ExtractionDefinitions.CreateExtractionDefinitionRequest, options?: RequestOptions): ApiPromise<CreateExtractionDefinitionResponse, ExtractionDefinitions.CreateExtractionDefinitionError>`
- **Wire**: `POST /extraction-definitions/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateExtractionDefinitionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ExtractionDefinitions.CreateExtractionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExtractionDefinitions.CreateExtractionDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `ExtractionDefinitionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExtractionDefinitionsRequest` | `extractionDefinitionsRequestSchema` | `src/models/extraction-definitions-request.ts` |
| `CreateExtractionDefinitionResponse` | `createExtractionDefinitionResponseSchema` | `src/models/create-extraction-definition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteExtractionDefinition

- **Signature**: `deleteExtractionDefinition(request: ExtractionDefinitions.DeleteExtractionDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ExtractionDefinitions.DeleteExtractionDefinitionError>`
- **Wire**: `DELETE /extraction-definitions/{InstanceId}/{ExtractionDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ExtractionDefinitions.DeleteExtractionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExtractionDefinitions.DeleteExtractionDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `extractionDefinitionId` | `path` | `ExtractionDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeExtractionDefinition

- **Signature**: `describeExtractionDefinition(request: ExtractionDefinitions.DescribeExtractionDefinitionRequest, options?: RequestOptions): ApiPromise<DescribeExtractionDefinitionResponse, ExtractionDefinitions.DescribeExtractionDefinitionError>`
- **Wire**: `GET /extraction-definitions/{InstanceId}/{ExtractionDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeExtractionDefinitionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ExtractionDefinitions.DescribeExtractionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExtractionDefinitions.DescribeExtractionDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `extractionDefinitionId` | `path` | `ExtractionDefinitionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeExtractionDefinitionResponse` | `describeExtractionDefinitionResponseSchema` | `src/models/describe-extraction-definition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listExtractionDefinitions

- **Signature**: `listExtractionDefinitions(request: ExtractionDefinitions.ListExtractionDefinitionsRequest, options?: RequestOptions): ApiPromise<ListExtractionDefinitionsResponse, ExtractionDefinitions.ListExtractionDefinitionsError>`
- **Wire**: `GET /extraction-definitions/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListExtractionDefinitionsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ExtractionDefinitions.ListExtractionDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExtractionDefinitions.ListExtractionDefinitionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListExtractionDefinitionsResponse` | `listExtractionDefinitionsResponseSchema` | `src/models/list-extraction-definitions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateExtractionDefinition

- **Signature**: `updateExtractionDefinition(request: ExtractionDefinitions.UpdateExtractionDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ExtractionDefinitions.UpdateExtractionDefinitionError>`
- **Wire**: `PUT /extraction-definitions/{InstanceId}/{ExtractionDefinitionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ExtractionDefinitions.UpdateExtractionDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExtractionDefinitions.UpdateExtractionDefinitionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `extractionDefinitionId` | `path` | `ExtractionDefinitionId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `ExtractionDefinitionsRequestUpdateExtractionDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExtractionDefinitionsRequestUpdateExtractionDefinition` | `extractionDefinitionsRequestUpdateExtractionDefinitionSchema` | `src/models/extraction-definitions-request-update-extraction-definition.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

