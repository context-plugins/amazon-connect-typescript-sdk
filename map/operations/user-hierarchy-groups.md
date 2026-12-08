<!-- Generated file — do not edit; regenerated with the SDK. -->

# UserHierarchyGroups — operations

Accessor: `client.userHierarchyGroups` · Source: `src/resources/user-hierarchy-groups.ts` · 3 operations · Request and error types: namespace `UserHierarchyGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createUserHierarchyGroup

- **Signature**: `createUserHierarchyGroup(request: UserHierarchyGroups.CreateUserHierarchyGroupRequest, options?: RequestOptions): ApiPromise<CreateUserHierarchyGroupResponse, UserHierarchyGroups.CreateUserHierarchyGroupError>`
- **Wire**: `PUT /user-hierarchy-groups/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateUserHierarchyGroupResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `UserHierarchyGroups.CreateUserHierarchyGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserHierarchyGroups.CreateUserHierarchyGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `UserHierarchyGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserHierarchyGroupsRequest` | `userHierarchyGroupsRequestSchema` | `src/models/user-hierarchy-groups-request.ts` |
| `CreateUserHierarchyGroupResponse` | `createUserHierarchyGroupResponseSchema` | `src/models/create-user-hierarchy-group-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteUserHierarchyGroup

- **Signature**: `deleteUserHierarchyGroup(request: UserHierarchyGroups.DeleteUserHierarchyGroupRequest, options?: RequestOptions): ApiPromise<string, UserHierarchyGroups.DeleteUserHierarchyGroupError>`
- **Wire**: `DELETE /user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `UserHierarchyGroups.DeleteUserHierarchyGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceInUseException"` [409] `ResourceInUseException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserHierarchyGroups.DeleteUserHierarchyGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `hierarchyGroupId` | `path` | `HierarchyGroupId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceInUseException` | `resourceInUseExceptionSchema` | `src/models/resource-in-use-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeUserHierarchyGroup

- **Signature**: `describeUserHierarchyGroup(request: UserHierarchyGroups.DescribeUserHierarchyGroupRequest, options?: RequestOptions): ApiPromise<DescribeUserHierarchyGroupResponse, UserHierarchyGroups.DescribeUserHierarchyGroupError>`
- **Wire**: `GET /user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeUserHierarchyGroupResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `UserHierarchyGroups.DescribeUserHierarchyGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserHierarchyGroups.DescribeUserHierarchyGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `hierarchyGroupId` | `path` | `HierarchyGroupId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeUserHierarchyGroupResponse` | `describeUserHierarchyGroupResponseSchema` | `src/models/describe-user-hierarchy-group-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

