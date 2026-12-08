<!-- Generated file — do not edit; regenerated with the SDK. -->

# AttachedFiles — operations

Accessor: `client.attachedFiles` · Source: `src/resources/attached-files.ts` · 5 operations · Request and error types: namespace `AttachedFiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetAttachedFileMetadata

- **Signature**: `batchGetAttachedFileMetadata(request: AttachedFiles.BatchGetAttachedFileMetadataRequest, options?: RequestOptions): ApiPromise<BatchGetAttachedFileMetadataResponse, AttachedFiles.BatchGetAttachedFileMetadataError>`
- **Wire**: `POST /attached-files/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetAttachedFileMetadataResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AttachedFiles.BatchGetAttachedFileMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttachedFiles.BatchGetAttachedFileMetadataRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `associatedResourceArn` | `query` | — | `string` | yes |
| `body` | `body` | — | `AttachedFilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttachedFilesRequest` | `attachedFilesRequestSchema` | `src/models/attached-files-request.ts` |
| `BatchGetAttachedFileMetadataResponse` | `batchGetAttachedFileMetadataResponseSchema` | `src/models/batch-get-attached-file-metadata-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### completeAttachedFileUpload

- **Signature**: `completeAttachedFileUpload(request: AttachedFiles.CompleteAttachedFileUploadRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AttachedFiles.CompleteAttachedFileUploadError>`
- **Wire**: `POST /attached-files/{InstanceId}/{FileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AttachedFiles.CompleteAttachedFileUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttachedFiles.CompleteAttachedFileUploadRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `fileId` | `path` | `FileId` | `string` | yes |
| `associatedResourceArn` | `query` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteAttachedFile

- **Signature**: `deleteAttachedFile(request: AttachedFiles.DeleteAttachedFileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AttachedFiles.DeleteAttachedFileError>`
- **Wire**: `DELETE /attached-files/{InstanceId}/{FileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AttachedFiles.DeleteAttachedFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttachedFiles.DeleteAttachedFileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `fileId` | `path` | `FileId` | `string` | yes |
| `associatedResourceArn` | `query` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAttachedFile

- **Signature**: `getAttachedFile(request: AttachedFiles.GetAttachedFileRequest, options?: RequestOptions): ApiPromise<GetAttachedFileResponse, AttachedFiles.GetAttachedFileError>`
- **Wire**: `GET /attached-files/{InstanceId}/{FileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAttachedFileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AttachedFiles.GetAttachedFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttachedFiles.GetAttachedFileRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `fileId` | `path` | `FileId` | `string` | yes |
| `associatedResourceArn` | `query` | — | `string` | yes |
| `urlExpiryInSeconds` | `query` | — | `number` | no |
| `urlContentDisposition` | `query` | — | `UrlContentDisposition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UrlContentDisposition` | `urlContentDispositionSchema` | `src/models/url-content-disposition.ts` |
| `GetAttachedFileResponse` | `getAttachedFileResponseSchema` | `src/models/get-attached-file-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startAttachedFileUpload

- **Signature**: `startAttachedFileUpload(request: AttachedFiles.StartAttachedFileUploadRequest, options?: RequestOptions): ApiPromise<StartAttachedFileUploadResponse, AttachedFiles.StartAttachedFileUploadError>`
- **Wire**: `PUT /attached-files/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartAttachedFileUploadResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `AttachedFiles.StartAttachedFileUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttachedFiles.StartAttachedFileUploadRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `associatedResourceArn` | `query` | — | `string` | yes |
| `body` | `body` | — | `AttachedFilesRequestStartAttachedFileUpload` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttachedFilesRequestStartAttachedFileUpload` | `attachedFilesRequestStartAttachedFileUploadSchema` | `src/models/attached-files-request-start-attached-file-upload.ts` |
| `StartAttachedFileUploadResponse` | `startAttachedFileUploadResponseSchema` | `src/models/start-attached-file-upload-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

