<!-- Generated file — do not edit; regenerated with the SDK. -->

# EvaluationForms — operations

Accessor: `client.evaluationForms` · Source: `src/resources/evaluation-forms.ts` · 5 operations · Request and error types: namespace `EvaluationForms`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEvaluationForm

- **Signature**: `createEvaluationForm(request: EvaluationForms.CreateEvaluationFormRequest, options?: RequestOptions): ApiPromise<CreateEvaluationFormResponse, EvaluationForms.CreateEvaluationFormError>`
- **Wire**: `PUT /evaluation-forms/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEvaluationFormResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EvaluationForms.CreateEvaluationFormError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvaluationForms.CreateEvaluationFormRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `EvaluationFormsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluationFormsRequest` | `evaluationFormsRequestSchema` | `src/models/evaluation-forms-request.ts` |
| `CreateEvaluationFormResponse` | `createEvaluationFormResponseSchema` | `src/models/create-evaluation-form-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteEvaluationForm

- **Signature**: `deleteEvaluationForm(request: EvaluationForms.DeleteEvaluationFormRequest, options?: RequestOptions): ApiPromise<string, EvaluationForms.DeleteEvaluationFormError>`
- **Wire**: `DELETE /evaluation-forms/{InstanceId}/{EvaluationFormId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EvaluationForms.DeleteEvaluationFormError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvaluationForms.DeleteEvaluationFormRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationFormId` | `path` | `EvaluationFormId` | `string` | yes |
| `version` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeEvaluationForm

- **Signature**: `describeEvaluationForm(request: EvaluationForms.DescribeEvaluationFormRequest, options?: RequestOptions): ApiPromise<DescribeEvaluationFormResponse, EvaluationForms.DescribeEvaluationFormError>`
- **Wire**: `GET /evaluation-forms/{InstanceId}/{EvaluationFormId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeEvaluationFormResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EvaluationForms.DescribeEvaluationFormError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvaluationForms.DescribeEvaluationFormRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationFormId` | `path` | `EvaluationFormId` | `string` | yes |
| `version` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeEvaluationFormResponse` | `describeEvaluationFormResponseSchema` | `src/models/describe-evaluation-form-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listEvaluationForms

- **Signature**: `listEvaluationForms(request: EvaluationForms.ListEvaluationFormsRequest, options?: RequestOptions): ApiPromise<ListEvaluationFormsResponse, EvaluationForms.ListEvaluationFormsError>`
- **Wire**: `GET /evaluation-forms/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEvaluationFormsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EvaluationForms.ListEvaluationFormsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvaluationForms.ListEvaluationFormsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEvaluationFormsResponse` | `listEvaluationFormsResponseSchema` | `src/models/list-evaluation-forms-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateEvaluationForm

- **Signature**: `updateEvaluationForm(request: EvaluationForms.UpdateEvaluationFormRequest, options?: RequestOptions): ApiPromise<UpdateEvaluationFormResponse, EvaluationForms.UpdateEvaluationFormError>`
- **Wire**: `PUT /evaluation-forms/{InstanceId}/{EvaluationFormId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEvaluationFormResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EvaluationForms.UpdateEvaluationFormError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EvaluationForms.UpdateEvaluationFormRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationFormId` | `path` | `EvaluationFormId` | `string` | yes |
| `body` | `body` | — | `EvaluationFormsRequestUpdateEvaluationForm` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluationFormsRequestUpdateEvaluationForm` | `evaluationFormsRequestUpdateEvaluationFormSchema` | `src/models/evaluation-forms-request-update-evaluation-form.ts` |
| `UpdateEvaluationFormResponse` | `updateEvaluationFormResponseSchema` | `src/models/update-evaluation-form-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

