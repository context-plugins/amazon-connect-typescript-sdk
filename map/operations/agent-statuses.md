<!-- Generated file — do not edit; regenerated with the SDK. -->

# AgentStatuses — operations

Accessor: `client.agentStatuses` · Source: `src/resources/agent-statuses.ts` · 1 operation · Request and error types: namespace `AgentStatuses`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAgentStatuses2

- **Signature**: `listAgentStatuses2(request: AgentStatuses.ListAgentStatuses2Request, options?: RequestOptions): ApiPromise<ListAgentStatusResponse, AgentStatuses.ListAgentStatuses2Error>`
- **Wire**: `GET /agent-status/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAgentStatusResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AgentStatuses.ListAgentStatuses2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentStatuses.ListAgentStatuses2Request` (4):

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

