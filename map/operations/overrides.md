<!-- Generated file — do not edit; regenerated with the SDK. -->

# Overrides — operations

Accessor: `client.overrides` · Source: `src/resources/overrides.ts` · 5 operations · Request and error types: namespace `Overrides`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createHoursOfOperationOverride

- **Signature**: `createHoursOfOperationOverride(request: Overrides.CreateHoursOfOperationOverrideRequest, options?: RequestOptions): ApiPromise<CreateHoursOfOperationOverrideResponse, Overrides.CreateHoursOfOperationOverrideError>`
- **Wire**: `PUT /hours-of-operations/{InstanceId}/{HoursOfOperationId}/overrides`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateHoursOfOperationOverrideResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Overrides.CreateHoursOfOperationOverrideError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Overrides.CreateHoursOfOperationOverrideRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |
| `body` | `body` | — | `HoursOfOperationsOverridesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HoursOfOperationsOverridesRequest` | `hoursOfOperationsOverridesRequestSchema` | `src/models/hours-of-operations-overrides-request.ts` |
| `CreateHoursOfOperationOverrideResponse` | `createHoursOfOperationOverrideResponseSchema` | `src/models/create-hours-of-operation-override-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteHoursOfOperationOverride

- **Signature**: `deleteHoursOfOperationOverride(request: Overrides.DeleteHoursOfOperationOverrideRequest, options?: RequestOptions): ApiPromise<string, Overrides.DeleteHoursOfOperationOverrideError>`
- **Wire**: `DELETE /hours-of-operations/{InstanceId}/{HoursOfOperationId}/overrides/{HoursOfOperationOverrideId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Overrides.DeleteHoursOfOperationOverrideError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Overrides.DeleteHoursOfOperationOverrideRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |
| `hoursOfOperationOverrideId` | `path` | `HoursOfOperationOverrideId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeHoursOfOperationOverride

- **Signature**: `describeHoursOfOperationOverride(request: Overrides.DescribeHoursOfOperationOverrideRequest, options?: RequestOptions): ApiPromise<DescribeHoursOfOperationOverrideResponse, Overrides.DescribeHoursOfOperationOverrideError>`
- **Wire**: `GET /hours-of-operations/{InstanceId}/{HoursOfOperationId}/overrides/{HoursOfOperationOverrideId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeHoursOfOperationOverrideResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Overrides.DescribeHoursOfOperationOverrideError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Overrides.DescribeHoursOfOperationOverrideRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |
| `hoursOfOperationOverrideId` | `path` | `HoursOfOperationOverrideId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeHoursOfOperationOverrideResponse` | `describeHoursOfOperationOverrideResponseSchema` | `src/models/describe-hours-of-operation-override-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listHoursOfOperationOverrides

- **Signature**: `listHoursOfOperationOverrides(request: Overrides.ListHoursOfOperationOverridesRequest, options?: RequestOptions): ApiPromise<ListHoursOfOperationOverridesResponse, Overrides.ListHoursOfOperationOverridesError>`
- **Wire**: `GET /hours-of-operations/{InstanceId}/{HoursOfOperationId}/overrides`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListHoursOfOperationOverridesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Overrides.ListHoursOfOperationOverridesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Overrides.ListHoursOfOperationOverridesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListHoursOfOperationOverridesResponse` | `listHoursOfOperationOverridesResponseSchema` | `src/models/list-hours-of-operation-overrides-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateHoursOfOperationOverride

- **Signature**: `updateHoursOfOperationOverride(request: Overrides.UpdateHoursOfOperationOverrideRequest, options?: RequestOptions): ApiPromise<string, Overrides.UpdateHoursOfOperationOverrideError>`
- **Wire**: `POST /hours-of-operations/{InstanceId}/{HoursOfOperationId}/overrides/{HoursOfOperationOverrideId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Overrides.UpdateHoursOfOperationOverrideError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conditionalOperationFailedException"` [409] `ConditionalOperationFailedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Overrides.UpdateHoursOfOperationOverrideRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |
| `hoursOfOperationOverrideId` | `path` | `HoursOfOperationOverrideId` | `string` | yes |
| `body` | `body` | — | `HoursOfOperationsOverridesHoursOfOperationOverrideIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HoursOfOperationsOverridesHoursOfOperationOverrideIdRequest` | `hoursOfOperationsOverridesHoursOfOperationOverrideIdRequestSchema` | `src/models/hours-of-operations-overrides-hours-of-operation-override-id-request.ts` |
| `ConditionalOperationFailedException` | `conditionalOperationFailedExceptionSchema` | `src/models/conditional-operation-failed-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

