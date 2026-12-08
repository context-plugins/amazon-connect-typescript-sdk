<!-- Generated file — do not edit; regenerated with the SDK. -->

# EmailAddresses — operations

Accessor: `client.emailAddresses` · Source: `src/resources/email-addresses.ts` · 5 operations · Request and error types: namespace `EmailAddresses`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEmailAddress

- **Signature**: `createEmailAddress(request: EmailAddresses.CreateEmailAddressRequest, options?: RequestOptions): ApiPromise<CreateEmailAddressResponse, EmailAddresses.CreateEmailAddressError>`
- **Wire**: `PUT /email-addresses/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEmailAddressResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EmailAddresses.CreateEmailAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EmailAddresses.CreateEmailAddressRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `EmailAddressesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EmailAddressesRequest` | `emailAddressesRequestSchema` | `src/models/email-addresses-request.ts` |
| `CreateEmailAddressResponse` | `createEmailAddressResponseSchema` | `src/models/create-email-address-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteEmailAddress

- **Signature**: `deleteEmailAddress(request: EmailAddresses.DeleteEmailAddressRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, EmailAddresses.DeleteEmailAddressError>`
- **Wire**: `DELETE /email-addresses/{InstanceId}/{EmailAddressId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EmailAddresses.DeleteEmailAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EmailAddresses.DeleteEmailAddressRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `emailAddressId` | `path` | `EmailAddressId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeEmailAddress

- **Signature**: `describeEmailAddress(request: EmailAddresses.DescribeEmailAddressRequest, options?: RequestOptions): ApiPromise<DescribeEmailAddressResponse, EmailAddresses.DescribeEmailAddressError>`
- **Wire**: `GET /email-addresses/{InstanceId}/{EmailAddressId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeEmailAddressResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EmailAddresses.DescribeEmailAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EmailAddresses.DescribeEmailAddressRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `emailAddressId` | `path` | `EmailAddressId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeEmailAddressResponse` | `describeEmailAddressResponseSchema` | `src/models/describe-email-address-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listQueueEmailAddresses

- **Signature**: `listQueueEmailAddresses(request: EmailAddresses.ListQueueEmailAddressesRequest, options?: RequestOptions): ApiPromise<ListQueueEmailAddressesResponse, EmailAddresses.ListQueueEmailAddressesError>`
- **Wire**: `GET /queues/{InstanceId}/{QueueId}/email-addresses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListQueueEmailAddressesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EmailAddresses.ListQueueEmailAddressesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EmailAddresses.ListQueueEmailAddressesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListQueueEmailAddressesResponse` | `listQueueEmailAddressesResponseSchema` | `src/models/list-queue-email-addresses-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateEmailAddressMetadata

- **Signature**: `updateEmailAddressMetadata(request: EmailAddresses.UpdateEmailAddressMetadataRequest, options?: RequestOptions): ApiPromise<UpdateEmailAddressMetadataResponse, EmailAddresses.UpdateEmailAddressMetadataError>`
- **Wire**: `POST /email-addresses/{InstanceId}/{EmailAddressId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEmailAddressMetadataResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `EmailAddresses.UpdateEmailAddressMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EmailAddresses.UpdateEmailAddressMetadataRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `emailAddressId` | `path` | `EmailAddressId` | `string` | yes |
| `body` | `body` | — | `EmailAddressesRequestUpdateEmailAddressMetadata` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EmailAddressesRequestUpdateEmailAddressMetadata` | `emailAddressesRequestUpdateEmailAddressMetadataSchema` | `src/models/email-addresses-request-update-email-address-metadata.ts` |
| `UpdateEmailAddressMetadataResponse` | `updateEmailAddressMetadataResponseSchema` | `src/models/update-email-address-metadata-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

