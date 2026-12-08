<!-- Generated file — do not edit; regenerated with the SDK. -->

# Attributes — operations

Accessor: `client.attributes` · Source: `src/resources/attributes.ts` · 9 operations · Request and error types: namespace `Attributes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataTableAttribute

- **Signature**: `createDataTableAttribute(request: Attributes.CreateDataTableAttributeRequest, options?: RequestOptions): ApiPromise<CreateDataTableAttributeResponse, Attributes.CreateDataTableAttributeError>`
- **Wire**: `PUT /data-tables/{InstanceId}/{DataTableId}/attributes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataTableAttributeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Attributes.CreateDataTableAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Attributes.CreateDataTableAttributeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `body` | `body` | — | `DataTablesAttributesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesAttributesRequest` | `dataTablesAttributesRequestSchema` | `src/models/data-tables-attributes-request.ts` |
| `CreateDataTableAttributeResponse` | `createDataTableAttributeResponseSchema` | `src/models/create-data-table-attribute-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteDataTableAttribute

- **Signature**: `deleteDataTableAttribute(request: Attributes.DeleteDataTableAttributeRequest, options?: RequestOptions): ApiPromise<DeleteDataTableAttributeResponse, Attributes.DeleteDataTableAttributeError>`
- **Wire**: `DELETE /data-tables/{InstanceId}/{DataTableId}/attributes/{AttributeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDataTableAttributeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Attributes.DeleteDataTableAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Attributes.DeleteDataTableAttributeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `attributeName` | `path` | `AttributeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDataTableAttributeResponse` | `deleteDataTableAttributeResponseSchema` | `src/models/delete-data-table-attribute-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeDataTableAttribute

- **Signature**: `describeDataTableAttribute(request: Attributes.DescribeDataTableAttributeRequest, options?: RequestOptions): ApiPromise<DescribeDataTableAttributeResponse, Attributes.DescribeDataTableAttributeError>`
- **Wire**: `GET /data-tables/{InstanceId}/{DataTableId}/attributes/{AttributeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDataTableAttributeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Attributes.DescribeDataTableAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Attributes.DescribeDataTableAttributeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `attributeName` | `path` | `AttributeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDataTableAttributeResponse` | `describeDataTableAttributeResponseSchema` | `src/models/describe-data-table-attribute-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeInstanceAttribute

- **Signature**: `describeInstanceAttribute(request: Attributes.DescribeInstanceAttributeRequest, options?: RequestOptions): ApiPromise<DescribeInstanceAttributeResponse, Attributes.DescribeInstanceAttributeError>`
- **Wire**: `GET /instance/{InstanceId}/attribute/{AttributeType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeInstanceAttributeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Attributes.DescribeInstanceAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Attributes.DescribeInstanceAttributeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `attributeType` | `path` | `AttributeType` | `AttributeTypeVariantVqqckn` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttributeTypeVariantVqqckn` | `attributeTypeVariantVqqcknSchema` | `src/models/attribute-type-variant-vqqckn.ts` |
| `DescribeInstanceAttributeResponse` | `describeInstanceAttributeResponseSchema` | `src/models/describe-instance-attribute-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDataTableAttributes

- **Signature**: `listDataTableAttributes(request: Attributes.ListDataTableAttributesRequest, options?: RequestOptions): ApiPromise<ListDataTableAttributesResponse, Attributes.ListDataTableAttributesError>`
- **Wire**: `POST /data-tables/{InstanceId}/{DataTableId}/attributes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDataTableAttributesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Attributes.ListDataTableAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Attributes.ListDataTableAttributesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `body` | `body` | — | `DataTablesAttributesRequestListDataTableAttributes` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesAttributesRequestListDataTableAttributes` | `dataTablesAttributesRequestListDataTableAttributesSchema` | `src/models/data-tables-attributes-request-list-data-table-attributes.ts` |
| `ListDataTableAttributesResponse` | `listDataTableAttributesResponseSchema` | `src/models/list-data-table-attributes-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listInstanceAttributes

- **Signature**: `listInstanceAttributes(request: Attributes.ListInstanceAttributesRequest, options?: RequestOptions): ApiPromise<ListInstanceAttributesResponse, Attributes.ListInstanceAttributesError>`
- **Wire**: `GET /instance/{InstanceId}/attributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInstanceAttributesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Attributes.ListInstanceAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Attributes.ListInstanceAttributesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInstanceAttributesResponse` | `listInstanceAttributesResponseSchema` | `src/models/list-instance-attributes-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listObjectTypeAttributes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listObjectTypeAttributes(request: Attributes.ListObjectTypeAttributesRequest, options?: RequestOptions): ApiPromise<ListObjectTypeAttributesResponse, Attributes.ListObjectTypeAttributesError>`
- **Wire**: `GET /domains/{DomainName}/object-types/{ObjectTypeName}/attributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListObjectTypeAttributesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Attributes.ListObjectTypeAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Attributes.ListObjectTypeAttributesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `objectTypeName` | `path` | `ObjectTypeName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListObjectTypeAttributesResponse` | `listObjectTypeAttributesResponseSchema` | `src/models/list-object-type-attributes-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateDataTableAttribute

- **Signature**: `updateDataTableAttribute(request: Attributes.UpdateDataTableAttributeRequest, options?: RequestOptions): ApiPromise<UpdateDataTableAttributeResponse, Attributes.UpdateDataTableAttributeError>`
- **Wire**: `POST /data-tables/{InstanceId}/{DataTableId}/attributes/{AttributeName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDataTableAttributeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Attributes.UpdateDataTableAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Attributes.UpdateDataTableAttributeRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataTableId` | `path` | `DataTableId` | `string` | yes |
| `attributeName` | `path` | `AttributeName` | `string` | yes |
| `body` | `body` | — | `DataTablesAttributesAttributeNameRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataTablesAttributesAttributeNameRequest` | `dataTablesAttributesAttributeNameRequestSchema` | `src/models/data-tables-attributes-attribute-name-request.ts` |
| `UpdateDataTableAttributeResponse` | `updateDataTableAttributeResponseSchema` | `src/models/update-data-table-attribute-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### updateInstanceAttribute

- **Signature**: `updateInstanceAttribute(request: Attributes.UpdateInstanceAttributeRequest, options?: RequestOptions): ApiPromise<string, Attributes.UpdateInstanceAttributeError>`
- **Wire**: `POST /instance/{InstanceId}/attribute/{AttributeType}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Attributes.UpdateInstanceAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Attributes.UpdateInstanceAttributeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `attributeType` | `path` | `AttributeType` | `AttributeTypeVariantVqqckn` | yes |
| `body` | `body` | — | `InstanceAttributeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttributeTypeVariantVqqckn` | `attributeTypeVariantVqqcknSchema` | `src/models/attribute-type-variant-vqqckn.ts` |
| `InstanceAttributeRequest` | `instanceAttributeRequestSchema` | `src/models/instance-attribute-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

