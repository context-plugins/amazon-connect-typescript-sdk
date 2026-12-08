<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContactFlowModules — operations

Accessor: `client.contactFlowModules` · Source: `src/resources/contact-flow-modules.ts` · 3 operations · Request and error types: namespace `ContactFlowModules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContactFlowModule

- **Signature**: `createContactFlowModule(request: ContactFlowModules.CreateContactFlowModuleRequest, options?: RequestOptions): ApiPromise<CreateContactFlowModuleResponse, ContactFlowModules.CreateContactFlowModuleError>`
- **Wire**: `PUT /contact-flow-modules/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateContactFlowModuleResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactFlowModules.CreateContactFlowModuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidContactFlowModuleException"` [400] `InvalidContactFlowModuleException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactFlowModules.CreateContactFlowModuleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `ContactFlowModulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowModulesRequest` | `contactFlowModulesRequestSchema` | `src/models/contact-flow-modules-request.ts` |
| `CreateContactFlowModuleResponse` | `createContactFlowModuleResponseSchema` | `src/models/create-contact-flow-module-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidContactFlowModuleException` | `invalidContactFlowModuleExceptionSchema` | `src/models/invalid-contact-flow-module-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteContactFlowModule

- **Signature**: `deleteContactFlowModule(request: ContactFlowModules.DeleteContactFlowModuleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ContactFlowModules.DeleteContactFlowModuleError>`
- **Wire**: `DELETE /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactFlowModules.DeleteContactFlowModuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactFlowModules.DeleteContactFlowModuleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowModuleId` | `path` | `ContactFlowModuleId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeContactFlowModule

- **Signature**: `describeContactFlowModule(request: ContactFlowModules.DescribeContactFlowModuleRequest, options?: RequestOptions): ApiPromise<DescribeContactFlowModuleResponse, ContactFlowModules.DescribeContactFlowModuleError>`
- **Wire**: `GET /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeContactFlowModuleResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactFlowModules.DescribeContactFlowModuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactFlowModules.DescribeContactFlowModuleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowModuleId` | `path` | `ContactFlowModuleId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeContactFlowModuleResponse` | `describeContactFlowModuleResponseSchema` | `src/models/describe-contact-flow-module-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

