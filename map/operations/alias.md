<!-- Generated file — do not edit; regenerated with the SDK. -->

# Alias — operations

Accessor: `client.alias` · Source: `src/resources/alias.ts` · 8 operations · Request and error types: namespace `Alias`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContactFlowAlias

- **Signature**: `createContactFlowAlias(request: Alias.CreateContactFlowAliasRequest, options?: RequestOptions): ApiPromise<CreateContactFlowAliasResponse, Alias.CreateContactFlowAliasError>`
- **Wire**: `PUT /contact-flows/{InstanceId}/{ContactFlowId}/alias`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateContactFlowAliasResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Alias.CreateContactFlowAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.CreateContactFlowAliasRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowId` | `path` | `ContactFlowId` | `string` | yes |
| `body` | `body` | — | `ContactFlowsAliasRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowsAliasRequest` | `contactFlowsAliasRequestSchema` | `src/models/contact-flows-alias-request.ts` |
| `CreateContactFlowAliasResponse` | `createContactFlowAliasResponseSchema` | `src/models/create-contact-flow-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### createContactFlowModuleAlias

- **Signature**: `createContactFlowModuleAlias(request: Alias.CreateContactFlowModuleAliasRequest, options?: RequestOptions): ApiPromise<CreateContactFlowModuleAliasResponse, Alias.CreateContactFlowModuleAliasError>`
- **Wire**: `PUT /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/alias`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateContactFlowModuleAliasResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Alias.CreateContactFlowModuleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.CreateContactFlowModuleAliasRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowModuleId` | `path` | `ContactFlowModuleId` | `string` | yes |
| `body` | `body` | — | `ContactFlowModulesAliasRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowModulesAliasRequest` | `contactFlowModulesAliasRequestSchema` | `src/models/contact-flow-modules-alias-request.ts` |
| `CreateContactFlowModuleAliasResponse` | `createContactFlowModuleAliasResponseSchema` | `src/models/create-contact-flow-module-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteContactFlowAlias

- **Signature**: `deleteContactFlowAlias(request: Alias.DeleteContactFlowAliasRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Alias.DeleteContactFlowAliasError>`
- **Wire**: `DELETE /contact-flows/{InstanceId}/{ContactFlowId}/alias/{AliasId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Alias.DeleteContactFlowAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.DeleteContactFlowAliasRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowId` | `path` | `ContactFlowId` | `string` | yes |
| `aliasId` | `path` | `AliasId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteContactFlowModuleAlias

- **Signature**: `deleteContactFlowModuleAlias(request: Alias.DeleteContactFlowModuleAliasRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Alias.DeleteContactFlowModuleAliasError>`
- **Wire**: `DELETE /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/alias/{AliasId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Alias.DeleteContactFlowModuleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.DeleteContactFlowModuleAliasRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowModuleId` | `path` | `ContactFlowModuleId` | `string` | yes |
| `aliasId` | `path` | `AliasId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeContactFlowAlias

- **Signature**: `describeContactFlowAlias(request: Alias.DescribeContactFlowAliasRequest, options?: RequestOptions): ApiPromise<DescribeContactFlowAliasResponse, Alias.DescribeContactFlowAliasError>`
- **Wire**: `GET /contact-flows/{InstanceId}/{ContactFlowId}/alias/{AliasId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeContactFlowAliasResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Alias.DescribeContactFlowAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.DescribeContactFlowAliasRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowId` | `path` | `ContactFlowId` | `string` | yes |
| `aliasId` | `path` | `AliasId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeContactFlowAliasResponse` | `describeContactFlowAliasResponseSchema` | `src/models/describe-contact-flow-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeContactFlowModuleAlias

- **Signature**: `describeContactFlowModuleAlias(request: Alias.DescribeContactFlowModuleAliasRequest, options?: RequestOptions): ApiPromise<DescribeContactFlowModuleAliasResponse, Alias.DescribeContactFlowModuleAliasError>`
- **Wire**: `GET /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/alias/{AliasId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeContactFlowModuleAliasResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Alias.DescribeContactFlowModuleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.DescribeContactFlowModuleAliasRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowModuleId` | `path` | `ContactFlowModuleId` | `string` | yes |
| `aliasId` | `path` | `AliasId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeContactFlowModuleAliasResponse` | `describeContactFlowModuleAliasResponseSchema` | `src/models/describe-contact-flow-module-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateContactFlowAlias

- **Signature**: `updateContactFlowAlias(request: Alias.UpdateContactFlowAliasRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Alias.UpdateContactFlowAliasError>`
- **Wire**: `POST /contact-flows/{InstanceId}/{ContactFlowId}/alias/{AliasId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Alias.UpdateContactFlowAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conditionalOperationFailedException"` [409] `ConditionalOperationFailedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.UpdateContactFlowAliasRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowId` | `path` | `ContactFlowId` | `string` | yes |
| `aliasId` | `path` | `AliasId` | `string` | yes |
| `body` | `body` | — | `ContactFlowsAliasAliasIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowsAliasAliasIdRequest` | `contactFlowsAliasAliasIdRequestSchema` | `src/models/contact-flows-alias-alias-id-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConditionalOperationFailedException` | `conditionalOperationFailedExceptionSchema` | `src/models/conditional-operation-failed-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateContactFlowModuleAlias

- **Signature**: `updateContactFlowModuleAlias(request: Alias.UpdateContactFlowModuleAliasRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Alias.UpdateContactFlowModuleAliasError>`
- **Wire**: `POST /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/alias/{AliasId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Alias.UpdateContactFlowModuleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conditionalOperationFailedException"` [409] `ConditionalOperationFailedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Alias.UpdateContactFlowModuleAliasRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowModuleId` | `path` | `ContactFlowModuleId` | `string` | yes |
| `aliasId` | `path` | `AliasId` | `string` | yes |
| `body` | `body` | — | `ContactFlowModulesAliasAliasIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowModulesAliasAliasIdRequest` | `contactFlowModulesAliasAliasIdRequestSchema` | `src/models/contact-flow-modules-alias-alias-id-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConditionalOperationFailedException` | `conditionalOperationFailedExceptionSchema` | `src/models/conditional-operation-failed-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

