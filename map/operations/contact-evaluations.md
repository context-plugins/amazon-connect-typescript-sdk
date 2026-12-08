<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContactEvaluations — operations

Accessor: `client.contactEvaluations` · Source: `src/resources/contact-evaluations.ts` · 5 operations · Request and error types: namespace `ContactEvaluations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteContactEvaluation

- **Signature**: `deleteContactEvaluation(request: ContactEvaluations.DeleteContactEvaluationRequest, options?: RequestOptions): ApiPromise<string, ContactEvaluations.DeleteContactEvaluationError>`
- **Wire**: `DELETE /contact-evaluations/{InstanceId}/{EvaluationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactEvaluations.DeleteContactEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactEvaluations.DeleteContactEvaluationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationId` | `path` | `EvaluationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeContactEvaluation

- **Signature**: `describeContactEvaluation(request: ContactEvaluations.DescribeContactEvaluationRequest, options?: RequestOptions): ApiPromise<DescribeContactEvaluationResponse, ContactEvaluations.DescribeContactEvaluationError>`
- **Wire**: `GET /contact-evaluations/{InstanceId}/{EvaluationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeContactEvaluationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactEvaluations.DescribeContactEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactEvaluations.DescribeContactEvaluationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationId` | `path` | `EvaluationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeContactEvaluationResponse` | `describeContactEvaluationResponseSchema` | `src/models/describe-contact-evaluation-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listContactEvaluations

- **Signature**: `listContactEvaluations(request: ContactEvaluations.ListContactEvaluationsRequest, options?: RequestOptions): ApiPromise<ListContactEvaluationsResponse, ContactEvaluations.ListContactEvaluationsError>`
- **Wire**: `GET /contact-evaluations/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListContactEvaluationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactEvaluations.ListContactEvaluationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactEvaluations.ListContactEvaluationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `query` | — | `string` | yes |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListContactEvaluationsResponse` | `listContactEvaluationsResponseSchema` | `src/models/list-contact-evaluations-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startContactEvaluation

- **Signature**: `startContactEvaluation(request: ContactEvaluations.StartContactEvaluationRequest, options?: RequestOptions): ApiPromise<StartContactEvaluationResponse, ContactEvaluations.StartContactEvaluationError>`
- **Wire**: `PUT /contact-evaluations/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartContactEvaluationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactEvaluations.StartContactEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactEvaluations.StartContactEvaluationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `ContactEvaluationsRequestStartContactEvaluation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactEvaluationsRequestStartContactEvaluation` | `contactEvaluationsRequestStartContactEvaluationSchema` | `src/models/contact-evaluations-request-start-contact-evaluation.ts` |
| `StartContactEvaluationResponse` | `startContactEvaluationResponseSchema` | `src/models/start-contact-evaluation-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateContactEvaluation

- **Signature**: `updateContactEvaluation(request: ContactEvaluations.UpdateContactEvaluationRequest, options?: RequestOptions): ApiPromise<UpdateContactEvaluationResponse, ContactEvaluations.UpdateContactEvaluationError>`
- **Wire**: `POST /contact-evaluations/{InstanceId}/{EvaluationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateContactEvaluationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactEvaluations.UpdateContactEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactEvaluations.UpdateContactEvaluationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationId` | `path` | `EvaluationId` | `string` | yes |
| `body` | `body` | — | `ContactEvaluationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactEvaluationsRequest` | `contactEvaluationsRequestSchema` | `src/models/contact-evaluations-request.ts` |
| `UpdateContactEvaluationResponse` | `updateContactEvaluationResponseSchema` | `src/models/update-contact-evaluation-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

