<!-- Generated file — do not edit; regenerated with the SDK. -->

# StorageConfig — operations

Accessor: `client.storageConfig` · Source: `src/resources/storage-config.ts` · 5 operations · Request and error types: namespace `StorageConfig`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateInstanceStorageConfig

- **Signature**: `associateInstanceStorageConfig(request: StorageConfig.AssociateInstanceStorageConfigRequest, options?: RequestOptions): ApiPromise<AssociateInstanceStorageConfigResponse, StorageConfig.AssociateInstanceStorageConfigError>`
- **Wire**: `PUT /instance/{InstanceId}/storage-config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateInstanceStorageConfigResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `StorageConfig.AssociateInstanceStorageConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageConfig.AssociateInstanceStorageConfigRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceStorageConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceStorageConfigRequest` | `instanceStorageConfigRequestSchema` | `src/models/instance-storage-config-request.ts` |
| `AssociateInstanceStorageConfigResponse` | `associateInstanceStorageConfigResponseSchema` | `src/models/associate-instance-storage-config-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeInstanceStorageConfig

- **Signature**: `describeInstanceStorageConfig(request: StorageConfig.DescribeInstanceStorageConfigRequest, options?: RequestOptions): ApiPromise<DescribeInstanceStorageConfigResponse, StorageConfig.DescribeInstanceStorageConfigError>`
- **Wire**: `GET /instance/{InstanceId}/storage-config/{AssociationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeInstanceStorageConfigResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `StorageConfig.DescribeInstanceStorageConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageConfig.DescribeInstanceStorageConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `associationId` | `path` | `AssociationId` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeVariantZypxlp` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeVariantZypxlp` | `resourceTypeVariantZypxlpSchema` | `src/models/resource-type-variant-zypxlp.ts` |
| `DescribeInstanceStorageConfigResponse` | `describeInstanceStorageConfigResponseSchema` | `src/models/describe-instance-storage-config-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateInstanceStorageConfig

- **Signature**: `disassociateInstanceStorageConfig(request: StorageConfig.DisassociateInstanceStorageConfigRequest, options?: RequestOptions): ApiPromise<string, StorageConfig.DisassociateInstanceStorageConfigError>`
- **Wire**: `DELETE /instance/{InstanceId}/storage-config/{AssociationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `StorageConfig.DisassociateInstanceStorageConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageConfig.DisassociateInstanceStorageConfigRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `associationId` | `path` | `AssociationId` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeVariantZypxlp` | yes |
| `clientToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeVariantZypxlp` | `resourceTypeVariantZypxlpSchema` | `src/models/resource-type-variant-zypxlp.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listInstanceStorageConfigs2

- **Signature**: `listInstanceStorageConfigs2(request: StorageConfig.ListInstanceStorageConfigs2Request, options?: RequestOptions): ApiPromise<ListInstanceStorageConfigsResponse, StorageConfig.ListInstanceStorageConfigs2Error>`
- **Wire**: `GET /instance/{InstanceId}/storage-configs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInstanceStorageConfigsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `StorageConfig.ListInstanceStorageConfigs2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageConfig.ListInstanceStorageConfigs2Request` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeVariantZypxlp` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeVariantZypxlp` | `resourceTypeVariantZypxlpSchema` | `src/models/resource-type-variant-zypxlp.ts` |
| `ListInstanceStorageConfigsResponse` | `listInstanceStorageConfigsResponseSchema` | `src/models/list-instance-storage-configs-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateInstanceStorageConfig

- **Signature**: `updateInstanceStorageConfig(request: StorageConfig.UpdateInstanceStorageConfigRequest, options?: RequestOptions): ApiPromise<string, StorageConfig.UpdateInstanceStorageConfigError>`
- **Wire**: `POST /instance/{InstanceId}/storage-config/{AssociationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `StorageConfig.UpdateInstanceStorageConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageConfig.UpdateInstanceStorageConfigRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `associationId` | `path` | `AssociationId` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeVariantZypxlp` | yes |
| `body` | `body` | — | `InstanceStorageConfigRequestUpdateInstanceStorageConfig` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeVariantZypxlp` | `resourceTypeVariantZypxlpSchema` | `src/models/resource-type-variant-zypxlp.ts` |
| `InstanceStorageConfigRequestUpdateInstanceStorageConfig` | `instanceStorageConfigRequestUpdateInstanceStorageConfigSchema` | `src/models/instance-storage-config-request-update-instance-storage-config.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

