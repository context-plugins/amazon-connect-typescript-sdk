<!-- Generated file — do not edit; regenerated with the SDK. -->

# PredefinedAttributes — operations

Accessor: `client.predefinedAttributes` · Source: `src/resources/predefined-attributes.ts` · 5 operations · Request and error types: namespace `PredefinedAttributes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPredefinedAttribute

- **Signature**: `createPredefinedAttribute(request: PredefinedAttributes.CreatePredefinedAttributeRequest, options?: RequestOptions): ApiPromise<string, PredefinedAttributes.CreatePredefinedAttributeError>`
- **Wire**: `PUT /predefined-attributes/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PredefinedAttributes.CreatePredefinedAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PredefinedAttributes.CreatePredefinedAttributeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `PredefinedAttributesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PredefinedAttributesRequest` | `predefinedAttributesRequestSchema` | `src/models/predefined-attributes-request.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deletePredefinedAttribute

- **Signature**: `deletePredefinedAttribute(request: PredefinedAttributes.DeletePredefinedAttributeRequest, options?: RequestOptions): ApiPromise<string, PredefinedAttributes.DeletePredefinedAttributeError>`
- **Wire**: `DELETE /predefined-attributes/{InstanceId}/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PredefinedAttributes.DeletePredefinedAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceInUseException"` [409] `ResourceInUseException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PredefinedAttributes.DeletePredefinedAttributeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceInUseException` | `resourceInUseExceptionSchema` | `src/models/resource-in-use-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describePredefinedAttribute

- **Signature**: `describePredefinedAttribute(request: PredefinedAttributes.DescribePredefinedAttributeRequest, options?: RequestOptions): ApiPromise<DescribePredefinedAttributeResponse, PredefinedAttributes.DescribePredefinedAttributeError>`
- **Wire**: `GET /predefined-attributes/{InstanceId}/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribePredefinedAttributeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PredefinedAttributes.DescribePredefinedAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PredefinedAttributes.DescribePredefinedAttributeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribePredefinedAttributeResponse` | `describePredefinedAttributeResponseSchema` | `src/models/describe-predefined-attribute-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listPredefinedAttributes

- **Signature**: `listPredefinedAttributes(request: PredefinedAttributes.ListPredefinedAttributesRequest, options?: RequestOptions): ApiPromise<ListPredefinedAttributesResponse, PredefinedAttributes.ListPredefinedAttributesError>`
- **Wire**: `GET /predefined-attributes/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPredefinedAttributesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PredefinedAttributes.ListPredefinedAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PredefinedAttributes.ListPredefinedAttributesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPredefinedAttributesResponse` | `listPredefinedAttributesResponseSchema` | `src/models/list-predefined-attributes-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updatePredefinedAttribute

- **Signature**: `updatePredefinedAttribute(request: PredefinedAttributes.UpdatePredefinedAttributeRequest, options?: RequestOptions): ApiPromise<string, PredefinedAttributes.UpdatePredefinedAttributeError>`
- **Wire**: `POST /predefined-attributes/{InstanceId}/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `PredefinedAttributes.UpdatePredefinedAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PredefinedAttributes.UpdatePredefinedAttributeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `PredefinedAttributesRequestUpdatePredefinedAttribute` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PredefinedAttributesRequestUpdatePredefinedAttribute` | `predefinedAttributesRequestUpdatePredefinedAttributeSchema` | `src/models/predefined-attributes-request-update-predefined-attribute.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

