<!-- Generated file — do not edit; regenerated with the SDK. -->

# PhoneNumber — operations

Accessor: `client.phoneNumber` · Source: `src/resources/phone-number.ts` · 7 operations · Request and error types: namespace `PhoneNumber`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### claimPhoneNumber

- **Signature**: `claimPhoneNumber(request?: PhoneNumber.ClaimPhoneNumberRequest, options?: RequestOptions): ApiPromise<ClaimPhoneNumberResponse, PhoneNumber.ClaimPhoneNumberError>`
- **Wire**: `POST /phone-number/claim`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ClaimPhoneNumberResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PhoneNumber.ClaimPhoneNumberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PhoneNumber.ClaimPhoneNumberRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PhoneNumberClaimRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneNumberClaimRequest` | `phoneNumberClaimRequestSchema` | `src/models/phone-number-claim-request.ts` |
| `ClaimPhoneNumberResponse` | `claimPhoneNumberResponseSchema` | `src/models/claim-phone-number-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describePhoneNumber

- **Signature**: `describePhoneNumber(request: PhoneNumber.DescribePhoneNumberRequest, options?: RequestOptions): ApiPromise<DescribePhoneNumberResponse, PhoneNumber.DescribePhoneNumberError>`
- **Wire**: `GET /phone-number/{PhoneNumberId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribePhoneNumberResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PhoneNumber.DescribePhoneNumberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PhoneNumber.DescribePhoneNumberRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `phoneNumberId` | `path` | `PhoneNumberId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribePhoneNumberResponse` | `describePhoneNumberResponseSchema` | `src/models/describe-phone-number-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### importPhoneNumber

- **Signature**: `importPhoneNumber(request?: PhoneNumber.ImportPhoneNumberRequest, options?: RequestOptions): ApiPromise<ImportPhoneNumberResponse, PhoneNumber.ImportPhoneNumberError>`
- **Wire**: `POST /phone-number/import`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ImportPhoneNumberResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PhoneNumber.ImportPhoneNumberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PhoneNumber.ImportPhoneNumberRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PhoneNumberImportRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneNumberImportRequest` | `phoneNumberImportRequestSchema` | `src/models/phone-number-import-request.ts` |
| `ImportPhoneNumberResponse` | `importPhoneNumberResponseSchema` | `src/models/import-phone-number-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listPhoneNumbersV2

- **Signature**: `listPhoneNumbersV2(request?: PhoneNumber.ListPhoneNumbersV2Request, options?: RequestOptions): ApiPromise<ListPhoneNumbersV2Response, PhoneNumber.ListPhoneNumbersV2Error>`
- **Wire**: `POST /phone-number/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPhoneNumbersV2Response`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PhoneNumber.ListPhoneNumbersV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PhoneNumber.ListPhoneNumbersV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PhoneNumberListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneNumberListRequest` | `phoneNumberListRequestSchema` | `src/models/phone-number-list-request.ts` |
| `ListPhoneNumbersV2Response` | `listPhoneNumbersV2ResponseSchema` | `src/models/list-phone-numbers-v2-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### releasePhoneNumber

- **Signature**: `releasePhoneNumber(request: PhoneNumber.ReleasePhoneNumberRequest, options?: RequestOptions): ApiPromise<string, PhoneNumber.ReleasePhoneNumberError>`
- **Wire**: `DELETE /phone-number/{PhoneNumberId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PhoneNumber.ReleasePhoneNumberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PhoneNumber.ReleasePhoneNumberRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `phoneNumberId` | `path` | `PhoneNumberId` | `string` | yes |
| `clientToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchAvailablePhoneNumbers

- **Signature**: `searchAvailablePhoneNumbers(request?: PhoneNumber.SearchAvailablePhoneNumbersRequest, options?: RequestOptions): ApiPromise<SearchAvailablePhoneNumbersResponse, PhoneNumber.SearchAvailablePhoneNumbersError>`
- **Wire**: `POST /phone-number/search-available`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchAvailablePhoneNumbersResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PhoneNumber.SearchAvailablePhoneNumbersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PhoneNumber.SearchAvailablePhoneNumbersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PhoneNumberSearchAvailableRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneNumberSearchAvailableRequest` | `phoneNumberSearchAvailableRequestSchema` | `src/models/phone-number-search-available-request.ts` |
| `SearchAvailablePhoneNumbersResponse` | `searchAvailablePhoneNumbersResponseSchema` | `src/models/search-available-phone-numbers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updatePhoneNumber

- **Signature**: `updatePhoneNumber(request: PhoneNumber.UpdatePhoneNumberRequest, options?: RequestOptions): ApiPromise<UpdatePhoneNumberResponse, PhoneNumber.UpdatePhoneNumberError>`
- **Wire**: `PUT /phone-number/{PhoneNumberId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePhoneNumberResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PhoneNumber.UpdatePhoneNumberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PhoneNumber.UpdatePhoneNumberRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `phoneNumberId` | `path` | `PhoneNumberId` | `string` | yes |
| `body` | `body` | — | `PhoneNumberRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneNumberRequest` | `phoneNumberRequestSchema` | `src/models/phone-number-request.ts` |
| `UpdatePhoneNumberResponse` | `updatePhoneNumberResponseSchema` | `src/models/update-phone-number-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

