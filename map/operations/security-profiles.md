<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityProfiles — operations

Accessor: `client.securityProfiles` · Source: `src/resources/security-profiles.ts` · 6 operations · Request and error types: namespace `SecurityProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSecurityProfile

- **Signature**: `createSecurityProfile(request: SecurityProfiles.CreateSecurityProfileRequest, options?: RequestOptions): ApiPromise<CreateSecurityProfileResponse, SecurityProfiles.CreateSecurityProfileError>`
- **Wire**: `PUT /security-profiles/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSecurityProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SecurityProfiles.CreateSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.CreateSecurityProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `SecurityProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SecurityProfilesRequest` | `securityProfilesRequestSchema` | `src/models/security-profiles-request.ts` |
| `CreateSecurityProfileResponse` | `createSecurityProfileResponseSchema` | `src/models/create-security-profile-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteSecurityProfile

- **Signature**: `deleteSecurityProfile(request: SecurityProfiles.DeleteSecurityProfileRequest, options?: RequestOptions): ApiPromise<string, SecurityProfiles.DeleteSecurityProfileError>`
- **Wire**: `DELETE /security-profiles/{InstanceId}/{SecurityProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SecurityProfiles.DeleteSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceInUseException"` [409] `ResourceInUseException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.DeleteSecurityProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `securityProfileId` | `path` | `SecurityProfileId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceInUseException` | `resourceInUseExceptionSchema` | `src/models/resource-in-use-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeSecurityProfile

- **Signature**: `describeSecurityProfile(request: SecurityProfiles.DescribeSecurityProfileRequest, options?: RequestOptions): ApiPromise<DescribeSecurityProfileResponse, SecurityProfiles.DescribeSecurityProfileError>`
- **Wire**: `GET /security-profiles/{InstanceId}/{SecurityProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeSecurityProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SecurityProfiles.DescribeSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.DescribeSecurityProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileId` | `path` | `SecurityProfileId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSecurityProfileResponse` | `describeSecurityProfileResponseSchema` | `src/models/describe-security-profile-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSecurityProfiles2

- **Signature**: `listSecurityProfiles2(request: SecurityProfiles.ListSecurityProfiles2Request, options?: RequestOptions): ApiPromise<ListSecurityProfilesResponse, SecurityProfiles.ListSecurityProfiles2Error>`
- **Wire**: `GET /security-profiles-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SecurityProfiles.ListSecurityProfiles2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.ListSecurityProfiles2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityProfilesResponse` | `listSecurityProfilesResponseSchema` | `src/models/list-security-profiles-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateSecurityProfile

- **Signature**: `updateSecurityProfile(request: SecurityProfiles.UpdateSecurityProfileRequest, options?: RequestOptions): ApiPromise<string, SecurityProfiles.UpdateSecurityProfileError>`
- **Wire**: `POST /security-profiles/{InstanceId}/{SecurityProfileId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SecurityProfiles.UpdateSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.UpdateSecurityProfileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileId` | `path` | `SecurityProfileId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `SecurityProfilesRequestUpdateSecurityProfile` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SecurityProfilesRequestUpdateSecurityProfile` | `securityProfilesRequestUpdateSecurityProfileSchema` | `src/models/security-profiles-request-update-security-profile.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateUserSecurityProfiles

- **Signature**: `updateUserSecurityProfiles(request: SecurityProfiles.UpdateUserSecurityProfilesRequest, options?: RequestOptions): ApiPromise<string, SecurityProfiles.UpdateUserSecurityProfilesError>`
- **Wire**: `POST /users/{InstanceId}/{UserId}/security-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SecurityProfiles.UpdateUserSecurityProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.UpdateUserSecurityProfilesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userId` | `path` | `UserId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `UsersSecurityProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersSecurityProfilesRequest` | `usersSecurityProfilesRequestSchema` | `src/models/users-security-profiles-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

