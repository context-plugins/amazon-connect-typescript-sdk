<!-- Generated file — do not edit; regenerated with the SDK. -->

# Metrics — operations

Accessor: `client.metrics` · Source: `src/resources/metrics.ts` · 9 operations · Request and error types: namespace `Metrics`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMetric

- **Signature**: `createMetric(request: Metrics.CreateMetricRequest, options?: RequestOptions): ApiPromise<CreateMetricResponse, Metrics.CreateMetricError>`
- **Wire**: `PUT /metrics/definitions/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMetricResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metrics.CreateMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.CreateMetricRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `MetricsDefinitionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetricsDefinitionsRequest` | `metricsDefinitionsRequestSchema` | `src/models/metrics-definitions-request.ts` |
| `CreateMetricResponse` | `createMetricResponseSchema` | `src/models/create-metric-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteMetric

- **Signature**: `deleteMetric(request: Metrics.DeleteMetricRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Metrics.DeleteMetricError>`
- **Wire**: `DELETE /metrics/definitions/{InstanceId}/{MetricId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metrics.DeleteMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceInUseException"` [409] `ResourceInUseException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.DeleteMetricRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `metricId` | `path` | `MetricId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceInUseException` | `resourceInUseExceptionSchema` | `src/models/resource-in-use-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeMetric

- **Signature**: `describeMetric(request: Metrics.DescribeMetricRequest, options?: RequestOptions): ApiPromise<DescribeMetricResponse, Metrics.DescribeMetricError>`
- **Wire**: `GET /metrics/definitions/{InstanceId}/{MetricId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeMetricResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metrics.DescribeMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.DescribeMetricRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `metricId` | `path` | `MetricId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeMetricResponse` | `describeMetricResponseSchema` | `src/models/describe-metric-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getContactMetrics

- **Signature**: `getContactMetrics(request?: Metrics.GetContactMetricsRequest, options?: RequestOptions): ApiPromise<GetContactMetricsResponse, Metrics.GetContactMetricsError>`
- **Wire**: `POST /metrics/contact`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetContactMetricsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metrics.GetContactMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.GetContactMetricsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MetricsContactRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetricsContactRequest` | `metricsContactRequestSchema` | `src/models/metrics-contact-request.ts` |
| `GetContactMetricsResponse` | `getContactMetricsResponseSchema` | `src/models/get-contact-metrics-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getCurrentMetricData

- **Signature**: `getCurrentMetricData(request: Metrics.GetCurrentMetricDataRequest, options?: RequestOptions): ApiPromise<GetCurrentMetricDataResponse, Metrics.GetCurrentMetricDataError>`
- **Wire**: `POST /metrics/current/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCurrentMetricDataResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metrics.GetCurrentMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.GetCurrentMetricDataRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `MetricsCurrentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetricsCurrentRequest` | `metricsCurrentRequestSchema` | `src/models/metrics-current-request.ts` |
| `GetCurrentMetricDataResponse` | `getCurrentMetricDataResponseSchema` | `src/models/get-current-metric-data-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getCurrentUserData

- **Signature**: `getCurrentUserData(request: Metrics.GetCurrentUserDataRequest, options?: RequestOptions): ApiPromise<GetCurrentUserDataResponse, Metrics.GetCurrentUserDataError>`
- **Wire**: `POST /metrics/userdata/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCurrentUserDataResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metrics.GetCurrentUserDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.GetCurrentUserDataRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `MetricsUserdataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetricsUserdataRequest` | `metricsUserdataRequestSchema` | `src/models/metrics-userdata-request.ts` |
| `GetCurrentUserDataResponse` | `getCurrentUserDataResponseSchema` | `src/models/get-current-user-data-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getMetricData

- **Signature**: `getMetricData(request: Metrics.GetMetricDataRequest, options?: RequestOptions): ApiPromise<GetMetricDataResponse, Metrics.GetMetricDataError>`
- **Wire**: `POST /metrics/historical/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMetricDataResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metrics.GetMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.GetMetricDataRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `MetricsHistoricalRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetricsHistoricalRequest` | `metricsHistoricalRequestSchema` | `src/models/metrics-historical-request.ts` |
| `GetMetricDataResponse` | `getMetricDataResponseSchema` | `src/models/get-metric-data-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getMetricDataV2

- **Signature**: `getMetricDataV2(request?: Metrics.GetMetricDataV2Request, options?: RequestOptions): ApiPromise<GetMetricDataV2Response, Metrics.GetMetricDataV2Error>`
- **Wire**: `POST /metrics/data`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMetricDataV2Response`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metrics.GetMetricDataV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.GetMetricDataV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MetricsDataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetricsDataRequest` | `metricsDataRequestSchema` | `src/models/metrics-data-request.ts` |
| `GetMetricDataV2Response` | `getMetricDataV2ResponseSchema` | `src/models/get-metric-data-v2-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listMetrics

- **Signature**: `listMetrics(request: Metrics.ListMetricsRequest, options?: RequestOptions): ApiPromise<ListMetricsResponse, Metrics.ListMetricsError>`
- **Wire**: `GET /metrics/definitions/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMetricsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Metrics.ListMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.ListMetricsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `type` | `query` | — | `TypeListMetrics` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeListMetrics` | `typeListMetricsSchema` | `src/models/type-list-metrics.ts` |
| `ListMetricsResponse` | `listMetricsResponseSchema` | `src/models/list-metrics-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

