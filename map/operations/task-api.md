<!-- Generated file — do not edit; regenerated with the SDK. -->

# TaskApi — operations

Accessor: `client.taskApi` · Source: `src/resources/task-api.ts` · 5 operations · Request and error types: namespace `TaskApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTaskTemplate

- **Signature**: `createTaskTemplate(request: TaskApi.CreateTaskTemplateRequest, options?: RequestOptions): ApiPromise<CreateTaskTemplateResponse, TaskApi.CreateTaskTemplateError>`
- **Wire**: `PUT /instance/{InstanceId}/task/template`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTaskTemplateResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TaskApi.CreateTaskTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskApi.CreateTaskTemplateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceTaskTemplateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceTaskTemplateRequest` | `instanceTaskTemplateRequestSchema` | `src/models/instance-task-template-request.ts` |
| `CreateTaskTemplateResponse` | `createTaskTemplateResponseSchema` | `src/models/create-task-template-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteTaskTemplate

- **Signature**: `deleteTaskTemplate(request: TaskApi.DeleteTaskTemplateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, TaskApi.DeleteTaskTemplateError>`
- **Wire**: `DELETE /instance/{InstanceId}/task/template/{TaskTemplateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TaskApi.DeleteTaskTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskApi.DeleteTaskTemplateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `taskTemplateId` | `path` | `TaskTemplateId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getTaskTemplate

- **Signature**: `getTaskTemplate(request: TaskApi.GetTaskTemplateRequest, options?: RequestOptions): ApiPromise<GetTaskTemplateResponse, TaskApi.GetTaskTemplateError>`
- **Wire**: `GET /instance/{InstanceId}/task/template/{TaskTemplateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTaskTemplateResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TaskApi.GetTaskTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskApi.GetTaskTemplateRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `taskTemplateId` | `path` | `TaskTemplateId` | `string` | yes |
| `snapshotVersion` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTaskTemplateResponse` | `getTaskTemplateResponseSchema` | `src/models/get-task-template-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listTaskTemplates

- **Signature**: `listTaskTemplates(request: TaskApi.ListTaskTemplatesRequest, options?: RequestOptions): ApiPromise<ListTaskTemplatesResponse, TaskApi.ListTaskTemplatesError>`
- **Wire**: `GET /instance/{InstanceId}/task/template`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTaskTemplatesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TaskApi.ListTaskTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskApi.ListTaskTemplatesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `status` | `query` | — | `StatusListTaskTemplates` | no |
| `name` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListTaskTemplates` | `statusListTaskTemplatesSchema` | `src/models/status-list-task-templates.ts` |
| `ListTaskTemplatesResponse` | `listTaskTemplatesResponseSchema` | `src/models/list-task-templates-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateTaskTemplate

- **Signature**: `updateTaskTemplate(request: TaskApi.UpdateTaskTemplateRequest, options?: RequestOptions): ApiPromise<UpdateTaskTemplateResponse, TaskApi.UpdateTaskTemplateError>`
- **Wire**: `POST /instance/{InstanceId}/task/template/{TaskTemplateId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateTaskTemplateResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TaskApi.UpdateTaskTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskApi.UpdateTaskTemplateRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskTemplateId` | `path` | `TaskTemplateId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceTaskTemplateRequestUpdateTaskTemplate` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceTaskTemplateRequestUpdateTaskTemplate` | `instanceTaskTemplateRequestUpdateTaskTemplateSchema` | `src/models/instance-task-template-request-update-task-template.ts` |
| `UpdateTaskTemplateResponse` | `updateTaskTemplateResponseSchema` | `src/models/update-task-template-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

