<!-- Generated file — do not edit; regenerated with the SDK. -->

# Prompts — operations

Accessor: `client.prompts` · Source: `src/resources/prompts.ts` · 4 operations · Request and error types: namespace `Prompts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPrompt

- **Signature**: `createPrompt(request: Prompts.CreatePromptRequest, options?: RequestOptions): ApiPromise<CreatePromptResponse, Prompts.CreatePromptError>`
- **Wire**: `PUT /prompts/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePromptResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Prompts.CreatePromptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.CreatePromptRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `PromptsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PromptsRequest` | `promptsRequestSchema` | `src/models/prompts-request.ts` |
| `CreatePromptResponse` | `createPromptResponseSchema` | `src/models/create-prompt-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |

### deletePrompt

- **Signature**: `deletePrompt(request: Prompts.DeletePromptRequest, options?: RequestOptions): ApiPromise<string, Prompts.DeletePromptError>`
- **Wire**: `DELETE /prompts/{InstanceId}/{PromptId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Prompts.DeletePromptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.DeletePromptRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `promptId` | `path` | `PromptId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describePrompt

- **Signature**: `describePrompt(request: Prompts.DescribePromptRequest, options?: RequestOptions): ApiPromise<DescribePromptResponse, Prompts.DescribePromptError>`
- **Wire**: `GET /prompts/{InstanceId}/{PromptId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribePromptResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Prompts.DescribePromptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.DescribePromptRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `promptId` | `path` | `PromptId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribePromptResponse` | `describePromptResponseSchema` | `src/models/describe-prompt-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updatePrompt

- **Signature**: `updatePrompt(request: Prompts.UpdatePromptRequest, options?: RequestOptions): ApiPromise<UpdatePromptResponse, Prompts.UpdatePromptError>`
- **Wire**: `POST /prompts/{InstanceId}/{PromptId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePromptResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Prompts.UpdatePromptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Prompts.UpdatePromptRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `promptId` | `path` | `PromptId` | `string` | yes |
| `body` | `body` | — | `PromptsRequestUpdatePrompt` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PromptsRequestUpdatePrompt` | `promptsRequestUpdatePromptSchema` | `src/models/prompts-request-update-prompt.ts` |
| `UpdatePromptResponse` | `updatePromptResponseSchema` | `src/models/update-prompt-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

