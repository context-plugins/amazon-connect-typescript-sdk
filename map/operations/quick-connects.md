<!-- Generated file — do not edit; regenerated with the SDK. -->

# QuickConnects — operations

Accessor: `client.quickConnects` · Source: `src/resources/quick-connects.ts` · 5 operations · Request and error types: namespace `QuickConnects`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createQuickConnect

- **Signature**: `createQuickConnect(request: QuickConnects.CreateQuickConnectRequest, options?: RequestOptions): ApiPromise<CreateQuickConnectResponse, QuickConnects.CreateQuickConnectError>`
- **Wire**: `PUT /quick-connects/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateQuickConnectResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `QuickConnects.CreateQuickConnectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuickConnects.CreateQuickConnectRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `QuickConnectsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QuickConnectsRequest` | `quickConnectsRequestSchema` | `src/models/quick-connects-request.ts` |
| `CreateQuickConnectResponse` | `createQuickConnectResponseSchema` | `src/models/create-quick-connect-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteQuickConnect

- **Signature**: `deleteQuickConnect(request: QuickConnects.DeleteQuickConnectRequest, options?: RequestOptions): ApiPromise<string, QuickConnects.DeleteQuickConnectError>`
- **Wire**: `DELETE /quick-connects/{InstanceId}/{QuickConnectId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `QuickConnects.DeleteQuickConnectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuickConnects.DeleteQuickConnectRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `quickConnectId` | `path` | `QuickConnectId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeQuickConnect

- **Signature**: `describeQuickConnect(request: QuickConnects.DescribeQuickConnectRequest, options?: RequestOptions): ApiPromise<DescribeQuickConnectResponse, QuickConnects.DescribeQuickConnectError>`
- **Wire**: `GET /quick-connects/{InstanceId}/{QuickConnectId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeQuickConnectResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `QuickConnects.DescribeQuickConnectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuickConnects.DescribeQuickConnectRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `quickConnectId` | `path` | `QuickConnectId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeQuickConnectResponse` | `describeQuickConnectResponseSchema` | `src/models/describe-quick-connect-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listQueueQuickConnects

- **Signature**: `listQueueQuickConnects(request: QuickConnects.ListQueueQuickConnectsRequest, options?: RequestOptions): ApiPromise<ListQueueQuickConnectsResponse, QuickConnects.ListQueueQuickConnectsError>`
- **Wire**: `GET /queues/{InstanceId}/{QueueId}/quick-connects`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListQueueQuickConnectsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `QuickConnects.ListQueueQuickConnectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuickConnects.ListQueueQuickConnectsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListQueueQuickConnectsResponse` | `listQueueQuickConnectsResponseSchema` | `src/models/list-queue-quick-connects-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listQuickConnects

- **Signature**: `listQuickConnects(request: QuickConnects.ListQuickConnectsRequest, options?: RequestOptions): ApiPromise<ListQuickConnectsResponse, QuickConnects.ListQuickConnectsError>`
- **Wire**: `GET /quick-connects/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListQuickConnectsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `QuickConnects.ListQuickConnectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuickConnects.ListQuickConnectsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `quickConnectTypes` | `query` | `QuickConnectTypes` | `QuickConnectTypeListQuickConnects[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QuickConnectTypeListQuickConnects` | `quickConnectTypeListQuickConnectsSchema` | `src/models/quick-connect-type-list-quick-connects.ts` |
| `ListQuickConnectsResponse` | `listQuickConnectsResponseSchema` | `src/models/list-quick-connects-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

