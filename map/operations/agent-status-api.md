<!-- Generated file — do not edit; regenerated with the SDK. -->

# AgentStatusApi — operations

Accessor: `client.agentStatusApi` · Source: `src/resources/agent-status-api.ts` · 4 operations · Request and error types: namespace `AgentStatusApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAgentStatus

- **Signature**: `createAgentStatus(request: AgentStatusApi.CreateAgentStatusRequest, options?: RequestOptions): ApiPromise<CreateAgentStatusResponse, AgentStatusApi.CreateAgentStatusError>`
- **Wire**: `PUT /agent-status/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAgentStatusResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AgentStatusApi.CreateAgentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentStatusApi.CreateAgentStatusRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `AgentStatusRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentStatusRequest` | `agentStatusRequestSchema` | `src/models/agent-status-request.ts` |
| `CreateAgentStatusResponse` | `createAgentStatusResponseSchema` | `src/models/create-agent-status-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeAgentStatus

- **Signature**: `describeAgentStatus(request: AgentStatusApi.DescribeAgentStatusRequest, options?: RequestOptions): ApiPromise<DescribeAgentStatusResponse, AgentStatusApi.DescribeAgentStatusError>`
- **Wire**: `GET /agent-status/{InstanceId}/{AgentStatusId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAgentStatusResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AgentStatusApi.DescribeAgentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentStatusApi.DescribeAgentStatusRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `agentStatusId` | `path` | `AgentStatusId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAgentStatusResponse` | `describeAgentStatusResponseSchema` | `src/models/describe-agent-status-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAgentStatuses

- **Signature**: `listAgentStatuses(request: AgentStatusApi.ListAgentStatusesRequest, options?: RequestOptions): ApiPromise<ListAgentStatusResponse, AgentStatusApi.ListAgentStatusesError>`
- **Wire**: `GET /agent-status/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAgentStatusResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AgentStatusApi.ListAgentStatusesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentStatusApi.ListAgentStatusesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `agentStatusTypes` | `query` | `AgentStatusTypes` | `AgentStatusType[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentStatusType` | `agentStatusTypeSchema` | `src/models/agent-status-type.ts` |
| `ListAgentStatusResponse` | `listAgentStatusResponseSchema` | `src/models/list-agent-status-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateAgentStatus

- **Signature**: `updateAgentStatus(request: AgentStatusApi.UpdateAgentStatusRequest, options?: RequestOptions): ApiPromise<string, AgentStatusApi.UpdateAgentStatusError>`
- **Wire**: `POST /agent-status/{InstanceId}/{AgentStatusId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AgentStatusApi.UpdateAgentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentStatusApi.UpdateAgentStatusRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `agentStatusId` | `path` | `AgentStatusId` | `string` | yes |
| `body` | `body` | — | `AgentStatusRequestUpdateAgentStatus` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentStatusRequestUpdateAgentStatus` | `agentStatusRequestUpdateAgentStatusSchema` | `src/models/agent-status-request-update-agent-status.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

