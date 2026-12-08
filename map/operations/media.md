<!-- Generated file — do not edit; regenerated with the SDK. -->

# Media — operations

Accessor: `client.media` · Source: `src/resources/media.ts` · 3 operations · Request and error types: namespace `Media`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteWorkspaceMedia

- **Signature**: `deleteWorkspaceMedia(request: Media.DeleteWorkspaceMediaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Media.DeleteWorkspaceMediaError>`
- **Wire**: `DELETE /workspaces/{InstanceId}/{WorkspaceId}/media`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Media.DeleteWorkspaceMediaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.DeleteWorkspaceMediaRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `mediaType` | `query` | — | `MediaType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MediaType` | `mediaTypeSchema` | `src/models/media-type.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### importWorkspaceMedia

- **Signature**: `importWorkspaceMedia(request: Media.ImportWorkspaceMediaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Media.ImportWorkspaceMediaError>`
- **Wire**: `POST /workspaces/{InstanceId}/{WorkspaceId}/media`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Media.ImportWorkspaceMediaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.ImportWorkspaceMediaRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `body` | `body` | — | `WorkspacesMediaRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesMediaRequest` | `workspacesMediaRequestSchema` | `src/models/workspaces-media-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listWorkspaceMedia

- **Signature**: `listWorkspaceMedia(request: Media.ListWorkspaceMediaRequest, options?: RequestOptions): ApiPromise<ListWorkspaceMediaResponse, Media.ListWorkspaceMediaError>`
- **Wire**: `GET /workspaces/{InstanceId}/{WorkspaceId}/media`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListWorkspaceMediaResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Media.ListWorkspaceMediaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.ListWorkspaceMediaRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWorkspaceMediaResponse` | `listWorkspaceMediaResponseSchema` | `src/models/list-workspace-media-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

