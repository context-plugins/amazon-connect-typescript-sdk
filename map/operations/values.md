<!-- Generated file — do not edit; regenerated with the SDK. -->

# Values — operations

Accessor: `client.values` · Source: `src/resources/values.ts` · 10 operations · Request and error types: namespace `Values`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchCreateDataTableValue

- **Signature**: `batchCreateDataTableValue(request: Values.BatchCreateDataTableValueRequest, options?: RequestOptions): ApiPromise<BatchCreateDataTableValueResponse, Values.BatchCreateDataTableValueError>`
- **Wire**: `POST /data-tables/{InstanceId}/{DataTableId}/values/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchCreateDataTableValueResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Values.BatchCreateDataTableValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Values.BatchCreateDataTableValueRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `body` | `body` | — | `DataTablesValuesCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesValuesCreateRequest` | `dataTablesValuesCreateRequestSchema` | `src/models/data-tables-values-create-request.ts` |
| `BatchCreateDataTableValueResponse` | `batchCreateDataTableValueResponseSchema` | `src/models/batch-create-data-table-value-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchDeleteDataTableValue

- **Signature**: `batchDeleteDataTableValue(request: Values.BatchDeleteDataTableValueRequest, options?: RequestOptions): ApiPromise<BatchDeleteDataTableValueResponse, Values.BatchDeleteDataTableValueError>`
- **Wire**: `POST /data-tables/{InstanceId}/{DataTableId}/values/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteDataTableValueResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Values.BatchDeleteDataTableValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Values.BatchDeleteDataTableValueRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `body` | `body` | — | `DataTablesValuesDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesValuesDeleteRequest` | `dataTablesValuesDeleteRequestSchema` | `src/models/data-tables-values-delete-request.ts` |
| `BatchDeleteDataTableValueResponse` | `batchDeleteDataTableValueResponseSchema` | `src/models/batch-delete-data-table-value-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchDescribeDataTableValue

- **Signature**: `batchDescribeDataTableValue(request: Values.BatchDescribeDataTableValueRequest, options?: RequestOptions): ApiPromise<BatchDescribeDataTableValueResponse, Values.BatchDescribeDataTableValueError>`
- **Wire**: `POST /data-tables/{InstanceId}/{DataTableId}/values/describe`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDescribeDataTableValueResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Values.BatchDescribeDataTableValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Values.BatchDescribeDataTableValueRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `body` | `body` | — | `DataTablesValuesDescribeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesValuesDescribeRequest` | `dataTablesValuesDescribeRequestSchema` | `src/models/data-tables-values-describe-request.ts` |
| `BatchDescribeDataTableValueResponse` | `batchDescribeDataTableValueResponseSchema` | `src/models/batch-describe-data-table-value-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchUpdateDataTableValue

- **Signature**: `batchUpdateDataTableValue(request: Values.BatchUpdateDataTableValueRequest, options?: RequestOptions): ApiPromise<BatchUpdateDataTableValueResponse, Values.BatchUpdateDataTableValueError>`
- **Wire**: `POST /data-tables/{InstanceId}/{DataTableId}/values/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchUpdateDataTableValueResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Values.BatchUpdateDataTableValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Values.BatchUpdateDataTableValueRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `body` | `body` | — | `DataTablesValuesUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesValuesUpdateRequest` | `dataTablesValuesUpdateRequestSchema` | `src/models/data-tables-values-update-request.ts` |
| `BatchUpdateDataTableValueResponse` | `batchUpdateDataTableValueResponseSchema` | `src/models/batch-update-data-table-value-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### evaluateDataTableValues

- **Signature**: `evaluateDataTableValues(request: Values.EvaluateDataTableValuesRequest, options?: RequestOptions): ApiPromise<EvaluateDataTableValuesResponse, Values.EvaluateDataTableValuesError>`
- **Wire**: `POST /data-tables/{InstanceId}/{DataTableId}/values/evaluate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EvaluateDataTableValuesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Values.EvaluateDataTableValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Values.EvaluateDataTableValuesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `body` | `body` | — | `DataTablesValuesEvaluateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesValuesEvaluateRequest` | `dataTablesValuesEvaluateRequestSchema` | `src/models/data-tables-values-evaluate-request.ts` |
| `EvaluateDataTableValuesResponse` | `evaluateDataTableValuesResponseSchema` | `src/models/evaluate-data-table-values-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDataTablePrimaryValues

- **Signature**: `listDataTablePrimaryValues(request: Values.ListDataTablePrimaryValuesRequest, options?: RequestOptions): ApiPromise<ListDataTablePrimaryValuesResponse, Values.ListDataTablePrimaryValuesError>`
- **Wire**: `POST /data-tables/{InstanceId}/{DataTableId}/values/list-primary`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDataTablePrimaryValuesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Values.ListDataTablePrimaryValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Values.ListDataTablePrimaryValuesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `body` | `body` | — | `DataTablesValuesListPrimaryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesValuesListPrimaryRequest` | `dataTablesValuesListPrimaryRequestSchema` | `src/models/data-tables-values-list-primary-request.ts` |
| `ListDataTablePrimaryValuesResponse` | `listDataTablePrimaryValuesResponseSchema` | `src/models/list-data-table-primary-values-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDataTableValues

- **Signature**: `listDataTableValues(request: Values.ListDataTableValuesRequest, options?: RequestOptions): ApiPromise<ListDataTableValuesResponse, Values.ListDataTableValuesError>`
- **Wire**: `POST /data-tables/{InstanceId}/{DataTableId}/values/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDataTableValuesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Values.ListDataTableValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Values.ListDataTableValuesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `body` | `body` | — | `DataTablesValuesListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesValuesListRequest` | `dataTablesValuesListRequestSchema` | `src/models/data-tables-values-list-request.ts` |
| `ListDataTableValuesResponse` | `listDataTableValuesResponseSchema` | `src/models/list-data-table-values-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listObjectTypeAttributeValues

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listObjectTypeAttributeValues(request: Values.ListObjectTypeAttributeValuesRequest, options?: RequestOptions): ApiPromise<ListObjectTypeAttributeValuesResponse, Values.ListObjectTypeAttributeValuesError>`
- **Wire**: `GET /domains/{DomainName}/object-types/{ObjectTypeName}/attributes/{AttributeName}/values`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListObjectTypeAttributeValuesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Values.ListObjectTypeAttributeValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Values.ListObjectTypeAttributeValuesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `objectTypeName` | `path` | `ObjectTypeName` | `string` | yes |
| `attributeName` | `path` | `AttributeName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListObjectTypeAttributeValuesResponse` | `listObjectTypeAttributeValuesResponseSchema` | `src/models/list-object-type-attribute-values-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listProfileAttributeValues

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProfileAttributeValues(request: Values.ListProfileAttributeValuesRequest, options?: RequestOptions): ApiPromise<ProfileAttributeValuesResponse, Values.ListProfileAttributeValuesError>`
- **Wire**: `GET /domains/{DomainName}/profile-attributes/{AttributeName}/values`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfileAttributeValuesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Values.ListProfileAttributeValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Values.ListProfileAttributeValuesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `attributeName` | `path` | `AttributeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileAttributeValuesResponse` | `profileAttributeValuesResponseSchema` | `src/models/profile-attribute-values-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateDataTablePrimaryValues

- **Signature**: `updateDataTablePrimaryValues(request: Values.UpdateDataTablePrimaryValuesRequest, options?: RequestOptions): ApiPromise<UpdateDataTablePrimaryValuesResponse, Values.UpdateDataTablePrimaryValuesError>`
- **Wire**: `POST /data-tables/{InstanceId}/{DataTableId}/values/update-primary`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDataTablePrimaryValuesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Values.UpdateDataTablePrimaryValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Values.UpdateDataTablePrimaryValuesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `body` | `body` | — | `DataTablesValuesUpdatePrimaryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesValuesUpdatePrimaryRequest` | `dataTablesValuesUpdatePrimaryRequestSchema` | `src/models/data-tables-values-update-primary-request.ts` |
| `UpdateDataTablePrimaryValuesResponse` | `updateDataTablePrimaryValuesResponseSchema` | `src/models/update-data-table-primary-values-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

