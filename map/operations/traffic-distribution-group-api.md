<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrafficDistributionGroupApi — operations

Accessor: `client.trafficDistributionGroupApi` · Source: `src/resources/traffic-distribution-group-api.ts` · 4 operations · Request and error types: namespace `TrafficDistributionGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTrafficDistributionGroup

- **Signature**: `createTrafficDistributionGroup(request?: TrafficDistributionGroupApi.CreateTrafficDistributionGroupRequest, options?: RequestOptions): ApiPromise<CreateTrafficDistributionGroupResponse, TrafficDistributionGroupApi.CreateTrafficDistributionGroupError>`
- **Wire**: `PUT /traffic-distribution-group`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTrafficDistributionGroupResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TrafficDistributionGroupApi.CreateTrafficDistributionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrafficDistributionGroupApi.CreateTrafficDistributionGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TrafficDistributionGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrafficDistributionGroupRequest` | `trafficDistributionGroupRequestSchema` | `src/models/traffic-distribution-group-request.ts` |
| `CreateTrafficDistributionGroupResponse` | `createTrafficDistributionGroupResponseSchema` | `src/models/create-traffic-distribution-group-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteTrafficDistributionGroup

- **Signature**: `deleteTrafficDistributionGroup(request: TrafficDistributionGroupApi.DeleteTrafficDistributionGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, TrafficDistributionGroupApi.DeleteTrafficDistributionGroupError>`
- **Wire**: `DELETE /traffic-distribution-group/{TrafficDistributionGroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TrafficDistributionGroupApi.DeleteTrafficDistributionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceInUseException"` [409] `ResourceInUseException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrafficDistributionGroupApi.DeleteTrafficDistributionGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `trafficDistributionGroupId` | `path` | `TrafficDistributionGroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceInUseException` | `resourceInUseExceptionSchema` | `src/models/resource-in-use-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeTrafficDistributionGroup

- **Signature**: `describeTrafficDistributionGroup(request: TrafficDistributionGroupApi.DescribeTrafficDistributionGroupRequest, options?: RequestOptions): ApiPromise<DescribeTrafficDistributionGroupResponse, TrafficDistributionGroupApi.DescribeTrafficDistributionGroupError>`
- **Wire**: `GET /traffic-distribution-group/{TrafficDistributionGroupId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeTrafficDistributionGroupResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TrafficDistributionGroupApi.DescribeTrafficDistributionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrafficDistributionGroupApi.DescribeTrafficDistributionGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `trafficDistributionGroupId` | `path` | `TrafficDistributionGroupId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeTrafficDistributionGroupResponse` | `describeTrafficDistributionGroupResponseSchema` | `src/models/describe-traffic-distribution-group-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listTrafficDistributionGroups2

- **Signature**: `listTrafficDistributionGroups2(request?: TrafficDistributionGroupApi.ListTrafficDistributionGroups2Request, options?: RequestOptions): ApiPromise<ListTrafficDistributionGroupsResponse, TrafficDistributionGroupApi.ListTrafficDistributionGroups2Error>`
- **Wire**: `GET /traffic-distribution-groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTrafficDistributionGroupsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TrafficDistributionGroupApi.ListTrafficDistributionGroups2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrafficDistributionGroupApi.ListTrafficDistributionGroups2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `instanceId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTrafficDistributionGroupsResponse` | `listTrafficDistributionGroupsResponseSchema` | `src/models/list-traffic-distribution-groups-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

