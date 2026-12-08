<!-- Generated file — do not edit; regenerated with the SDK. -->

# Pages — operations

Accessor: `client.pages` · Source: `src/resources/pages.ts` · 4 operations · Request and error types: namespace `Pages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWorkspacePage

- **Signature**: `createWorkspacePage(request: Pages.CreateWorkspacePageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Pages.CreateWorkspacePageError>`
- **Wire**: `PUT /workspaces/{InstanceId}/{WorkspaceId}/pages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Pages.CreateWorkspacePageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pages.CreateWorkspacePageRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `body` | `body` | — | `WorkspacesPagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesPagesRequest` | `workspacesPagesRequestSchema` | `src/models/workspaces-pages-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### deleteWorkspacePage

- **Signature**: `deleteWorkspacePage(request: Pages.DeleteWorkspacePageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Pages.DeleteWorkspacePageError>`
- **Wire**: `DELETE /workspaces/{InstanceId}/{WorkspaceId}/pages/{Page}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Pages.DeleteWorkspacePageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pages.DeleteWorkspacePageRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `page` | `path` | `Page` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listWorkspacePages

- **Signature**: `listWorkspacePages(request: Pages.ListWorkspacePagesRequest, options?: RequestOptions): ApiPromise<ListWorkspacePagesResponse, Pages.ListWorkspacePagesError>`
- **Wire**: `GET /workspaces/{InstanceId}/{WorkspaceId}/pages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListWorkspacePagesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Pages.ListWorkspacePagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pages.ListWorkspacePagesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWorkspacePagesResponse` | `listWorkspacePagesResponseSchema` | `src/models/list-workspace-pages-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateWorkspacePage

- **Signature**: `updateWorkspacePage(request: Pages.UpdateWorkspacePageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Pages.UpdateWorkspacePageError>`
- **Wire**: `POST /workspaces/{InstanceId}/{WorkspaceId}/pages/{Page}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Pages.UpdateWorkspacePageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pages.UpdateWorkspacePageRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `page` | `path` | `Page` | `string` | yes |
| `body` | `body` | — | `WorkspacesPagesPageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesPagesPageRequest` | `workspacesPagesPageRequestSchema` | `src/models/workspaces-pages-page-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

