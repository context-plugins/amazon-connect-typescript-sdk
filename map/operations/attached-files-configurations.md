<!-- Generated file — do not edit; regenerated with the SDK. -->

# AttachedFilesConfigurations — operations

Accessor: `client.attachedFilesConfigurations` · Source: `src/resources/attached-files-configurations.ts` · 3 operations · Request and error types: namespace `AttachedFilesConfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeAttachedFilesConfiguration

- **Signature**: `describeAttachedFilesConfiguration(request: AttachedFilesConfigurations.DescribeAttachedFilesConfigurationRequest, options?: RequestOptions): ApiPromise<DescribeAttachedFilesConfigurationResponse, AttachedFilesConfigurations.DescribeAttachedFilesConfigurationError>`
- **Wire**: `GET /attached-files-configurations/{InstanceId}/{AttachmentScope}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAttachedFilesConfigurationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AttachedFilesConfigurations.DescribeAttachedFilesConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttachedFilesConfigurations.DescribeAttachedFilesConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `attachmentScope` | `path` | `AttachmentScope` | `AttachmentScopeVariantRcslei` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttachmentScopeVariantRcslei` | `attachmentScopeVariantRcsleiSchema` | `src/models/attachment-scope-variant-rcslei.ts` |
| `DescribeAttachedFilesConfigurationResponse` | `describeAttachedFilesConfigurationResponseSchema` | `src/models/describe-attached-files-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAttachedFilesConfigurations

- **Signature**: `listAttachedFilesConfigurations(request: AttachedFilesConfigurations.ListAttachedFilesConfigurationsRequest, options?: RequestOptions): ApiPromise<ListAttachedFilesConfigurationsResponse, AttachedFilesConfigurations.ListAttachedFilesConfigurationsError>`
- **Wire**: `GET /attached-files-configurations/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAttachedFilesConfigurationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AttachedFilesConfigurations.ListAttachedFilesConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttachedFilesConfigurations.ListAttachedFilesConfigurationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAttachedFilesConfigurationsResponse` | `listAttachedFilesConfigurationsResponseSchema` | `src/models/list-attached-files-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateAttachedFilesConfiguration

- **Signature**: `updateAttachedFilesConfiguration(request: AttachedFilesConfigurations.UpdateAttachedFilesConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateAttachedFilesConfigurationResponse, AttachedFilesConfigurations.UpdateAttachedFilesConfigurationError>`
- **Wire**: `POST /attached-files-configurations/{InstanceId}/{AttachmentScope}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAttachedFilesConfigurationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AttachedFilesConfigurations.UpdateAttachedFilesConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttachedFilesConfigurations.UpdateAttachedFilesConfigurationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `attachmentScope` | `path` | `AttachmentScope` | `AttachmentScopeVariantRcslei` | yes |
| `body` | `body` | — | `AttachedFilesConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttachmentScopeVariantRcslei` | `attachmentScopeVariantRcsleiSchema` | `src/models/attachment-scope-variant-rcslei.ts` |
| `AttachedFilesConfigurationsRequest` | `attachedFilesConfigurationsRequestSchema` | `src/models/attached-files-configurations-request.ts` |
| `UpdateAttachedFilesConfigurationResponse` | `updateAttachedFilesConfigurationResponseSchema` | `src/models/update-attached-files-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

