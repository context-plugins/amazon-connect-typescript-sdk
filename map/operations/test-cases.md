<!-- Generated file — do not edit; regenerated with the SDK. -->

# TestCases — operations

Accessor: `client.testCases` · Source: `src/resources/test-cases.ts` · 4 operations · Request and error types: namespace `TestCases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTestCase

- **Signature**: `createTestCase(request: TestCases.CreateTestCaseRequest, options?: RequestOptions): ApiPromise<CreateTestCaseResponse, TestCases.CreateTestCaseError>`
- **Wire**: `PUT /test-cases/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTestCaseResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TestCases.CreateTestCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestCases.CreateTestCaseRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `xAmzResourceId` | `header` | `x-amz-resource-id` | `string` | no |
| `xAmzLastModifiedTime` | `header` | `x-amz-last-modified-time` | `Date` (date-time) | no |
| `xAmzLastModifiedRegion` | `header` | `x-amz-last-modified-region` | `string` | no |
| `body` | `body` | — | `TestCasesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TestCasesRequest` | `testCasesRequestSchema` | `src/models/test-cases-request.ts` |
| `CreateTestCaseResponse` | `createTestCaseResponseSchema` | `src/models/create-test-case-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### deleteTestCase

- **Signature**: `deleteTestCase(request: TestCases.DeleteTestCaseRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, TestCases.DeleteTestCaseError>`
- **Wire**: `DELETE /test-cases/{InstanceId}/{TestCaseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TestCases.DeleteTestCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestCases.DeleteTestCaseRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `testCaseId` | `path` | `TestCaseId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeTestCase

- **Signature**: `describeTestCase(request: TestCases.DescribeTestCaseRequest, options?: RequestOptions): ApiPromise<DescribeTestCaseResponse, TestCases.DescribeTestCaseError>`
- **Wire**: `GET /test-cases/{InstanceId}/{TestCaseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeTestCaseResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TestCases.DescribeTestCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestCases.DescribeTestCaseRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `testCaseId` | `path` | `TestCaseId` | `string` | yes |
| `status` | `query` | — | `StatusDescribeTestCase` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusDescribeTestCase` | `statusDescribeTestCaseSchema` | `src/models/status-describe-test-case.ts` |
| `DescribeTestCaseResponse` | `describeTestCaseResponseSchema` | `src/models/describe-test-case-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateTestCase

- **Signature**: `updateTestCase(request: TestCases.UpdateTestCaseRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, TestCases.UpdateTestCaseError>`
- **Wire**: `POST /test-cases/{InstanceId}/{TestCaseId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `TestCases.UpdateTestCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestCases.UpdateTestCaseRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `testCaseId` | `path` | `TestCaseId` | `string` | yes |
| `xAmzLastModifiedTime` | `header` | `x-amz-last-modified-time` | `Date` (date-time) | no |
| `xAmzLastModifiedRegion` | `header` | `x-amz-last-modified-region` | `string` | no |
| `body` | `body` | — | `TestCasesRequestUpdateTestCase` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TestCasesRequestUpdateTestCase` | `testCasesRequestUpdateTestCaseSchema` | `src/models/test-cases-request-update-test-case.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

