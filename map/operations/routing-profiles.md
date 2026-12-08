<!-- Generated file — do not edit; regenerated with the SDK. -->

# RoutingProfiles — operations

Accessor: `client.routingProfiles` · Source: `src/resources/routing-profiles.ts` · 5 operations · Request and error types: namespace `RoutingProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRoutingProfile

- **Signature**: `createRoutingProfile(request: RoutingProfiles.CreateRoutingProfileRequest, options?: RequestOptions): ApiPromise<CreateRoutingProfileResponse, RoutingProfiles.CreateRoutingProfileError>`
- **Wire**: `PUT /routing-profiles/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRoutingProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RoutingProfiles.CreateRoutingProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoutingProfiles.CreateRoutingProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `RoutingProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingProfilesRequest` | `routingProfilesRequestSchema` | `src/models/routing-profiles-request.ts` |
| `CreateRoutingProfileResponse` | `createRoutingProfileResponseSchema` | `src/models/create-routing-profile-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteRoutingProfile

- **Signature**: `deleteRoutingProfile(request: RoutingProfiles.DeleteRoutingProfileRequest, options?: RequestOptions): ApiPromise<string, RoutingProfiles.DeleteRoutingProfileError>`
- **Wire**: `DELETE /routing-profiles/{InstanceId}/{RoutingProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RoutingProfiles.DeleteRoutingProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceInUseException"` [409] `ResourceInUseException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoutingProfiles.DeleteRoutingProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `routingProfileId` | `path` | `RoutingProfileId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceInUseException` | `resourceInUseExceptionSchema` | `src/models/resource-in-use-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeRoutingProfile

- **Signature**: `describeRoutingProfile(request: RoutingProfiles.DescribeRoutingProfileRequest, options?: RequestOptions): ApiPromise<DescribeRoutingProfileResponse, RoutingProfiles.DescribeRoutingProfileError>`
- **Wire**: `GET /routing-profiles/{InstanceId}/{RoutingProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeRoutingProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RoutingProfiles.DescribeRoutingProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoutingProfiles.DescribeRoutingProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `routingProfileId` | `path` | `RoutingProfileId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeRoutingProfileResponse` | `describeRoutingProfileResponseSchema` | `src/models/describe-routing-profile-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listRoutingProfiles2

- **Signature**: `listRoutingProfiles2(request: RoutingProfiles.ListRoutingProfiles2Request, options?: RequestOptions): ApiPromise<ListRoutingProfilesResponse, RoutingProfiles.ListRoutingProfiles2Error>`
- **Wire**: `GET /routing-profiles-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRoutingProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RoutingProfiles.ListRoutingProfiles2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoutingProfiles.ListRoutingProfiles2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRoutingProfilesResponse` | `listRoutingProfilesResponseSchema` | `src/models/list-routing-profiles-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateUserRoutingProfile

- **Signature**: `updateUserRoutingProfile(request: RoutingProfiles.UpdateUserRoutingProfileRequest, options?: RequestOptions): ApiPromise<string, RoutingProfiles.UpdateUserRoutingProfileError>`
- **Wire**: `POST /users/{InstanceId}/{UserId}/routing-profile`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `RoutingProfiles.UpdateUserRoutingProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoutingProfiles.UpdateUserRoutingProfileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userId` | `path` | `UserId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `UsersRoutingProfileRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersRoutingProfileRequest` | `usersRoutingProfileRequestSchema` | `src/models/users-routing-profile-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

