<!-- Generated file — do not edit; regenerated with the SDK. -->

# HoursOfOperations — operations

Accessor: `client.hoursOfOperations` · Source: `src/resources/hours-of-operations.ts` · 6 operations · Request and error types: namespace `HoursOfOperations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createHoursOfOperation

- **Signature**: `createHoursOfOperation(request: HoursOfOperations.CreateHoursOfOperationRequest, options?: RequestOptions): ApiPromise<CreateHoursOfOperationResponse, HoursOfOperations.CreateHoursOfOperationError>`
- **Wire**: `PUT /hours-of-operations/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateHoursOfOperationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `HoursOfOperations.CreateHoursOfOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HoursOfOperations.CreateHoursOfOperationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `HoursOfOperationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HoursOfOperationsRequest` | `hoursOfOperationsRequestSchema` | `src/models/hours-of-operations-request.ts` |
| `CreateHoursOfOperationResponse` | `createHoursOfOperationResponseSchema` | `src/models/create-hours-of-operation-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### deleteHoursOfOperation

- **Signature**: `deleteHoursOfOperation(request: HoursOfOperations.DeleteHoursOfOperationRequest, options?: RequestOptions): ApiPromise<string, HoursOfOperations.DeleteHoursOfOperationError>`
- **Wire**: `DELETE /hours-of-operations/{InstanceId}/{HoursOfOperationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `HoursOfOperations.DeleteHoursOfOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HoursOfOperations.DeleteHoursOfOperationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeHoursOfOperation

- **Signature**: `describeHoursOfOperation(request: HoursOfOperations.DescribeHoursOfOperationRequest, options?: RequestOptions): ApiPromise<DescribeHoursOfOperationResponse, HoursOfOperations.DescribeHoursOfOperationError>`
- **Wire**: `GET /hours-of-operations/{InstanceId}/{HoursOfOperationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeHoursOfOperationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `HoursOfOperations.DescribeHoursOfOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HoursOfOperations.DescribeHoursOfOperationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeHoursOfOperationResponse` | `describeHoursOfOperationResponseSchema` | `src/models/describe-hours-of-operation-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listHoursOfOperations

- **Signature**: `listHoursOfOperations(request: HoursOfOperations.ListHoursOfOperationsRequest, options?: RequestOptions): ApiPromise<ListHoursOfOperationsResponse, HoursOfOperations.ListHoursOfOperationsError>`
- **Wire**: `GET /hours-of-operations-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListHoursOfOperationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `HoursOfOperations.ListHoursOfOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HoursOfOperations.ListHoursOfOperationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListHoursOfOperationsResponse` | `listHoursOfOperationsResponseSchema` | `src/models/list-hours-of-operations-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateHoursOfOperation

- **Signature**: `updateHoursOfOperation(request: HoursOfOperations.UpdateHoursOfOperationRequest, options?: RequestOptions): ApiPromise<string, HoursOfOperations.UpdateHoursOfOperationError>`
- **Wire**: `POST /hours-of-operations/{InstanceId}/{HoursOfOperationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `HoursOfOperations.UpdateHoursOfOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HoursOfOperations.UpdateHoursOfOperationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |
| `body` | `body` | — | `HoursOfOperationsRequestUpdateHoursOfOperation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HoursOfOperationsRequestUpdateHoursOfOperation` | `hoursOfOperationsRequestUpdateHoursOfOperationSchema` | `src/models/hours-of-operations-request-update-hours-of-operation.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateQueueHoursOfOperation

- **Signature**: `updateQueueHoursOfOperation(request: HoursOfOperations.UpdateQueueHoursOfOperationRequest, options?: RequestOptions): ApiPromise<string, HoursOfOperations.UpdateQueueHoursOfOperationError>`
- **Wire**: `POST /queues/{InstanceId}/{QueueId}/hours-of-operation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `HoursOfOperations.UpdateQueueHoursOfOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HoursOfOperations.UpdateQueueHoursOfOperationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `body` | `body` | — | `QueuesHoursOfOperationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesHoursOfOperationRequest` | `queuesHoursOfOperationRequestSchema` | `src/models/queues-hours-of-operation-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

