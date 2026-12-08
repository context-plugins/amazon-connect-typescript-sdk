<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContactFlows — operations

Accessor: `client.contactFlows` · Source: `src/resources/contact-flows.ts` · 6 operations · Request and error types: namespace `ContactFlows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associatePhoneNumberContactFlow

- **Signature**: `associatePhoneNumberContactFlow(request: ContactFlows.AssociatePhoneNumberContactFlowRequest, options?: RequestOptions): ApiPromise<string, ContactFlows.AssociatePhoneNumberContactFlowError>`
- **Wire**: `PUT /phone-number/{PhoneNumberId}/contact-flow`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactFlows.AssociatePhoneNumberContactFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactFlows.AssociatePhoneNumberContactFlowRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `phoneNumberId` | `path` | `PhoneNumberId` | `string` | yes |
| `body` | `body` | — | `PhoneNumberContactFlowRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneNumberContactFlowRequest` | `phoneNumberContactFlowRequestSchema` | `src/models/phone-number-contact-flow-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createContactFlow

- **Signature**: `createContactFlow(request: ContactFlows.CreateContactFlowRequest, options?: RequestOptions): ApiPromise<CreateContactFlowResponse, ContactFlows.CreateContactFlowError>`
- **Wire**: `PUT /contact-flows/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateContactFlowResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactFlows.CreateContactFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidContactFlowException"` [400] `InvalidContactFlowException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactFlows.CreateContactFlowRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `ContactFlowsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowsRequest` | `contactFlowsRequestSchema` | `src/models/contact-flows-request.ts` |
| `CreateContactFlowResponse` | `createContactFlowResponseSchema` | `src/models/create-contact-flow-response.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidContactFlowException` | `invalidContactFlowExceptionSchema` | `src/models/invalid-contact-flow-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteContactFlow

- **Signature**: `deleteContactFlow(request: ContactFlows.DeleteContactFlowRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ContactFlows.DeleteContactFlowError>`
- **Wire**: `DELETE /contact-flows/{InstanceId}/{ContactFlowId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactFlows.DeleteContactFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactFlows.DeleteContactFlowRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowId` | `path` | `ContactFlowId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeContactFlow

- **Signature**: `describeContactFlow(request: ContactFlows.DescribeContactFlowRequest, options?: RequestOptions): ApiPromise<DescribeContactFlowResponse, ContactFlows.DescribeContactFlowError>`
- **Wire**: `GET /contact-flows/{InstanceId}/{ContactFlowId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeContactFlowResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactFlows.DescribeContactFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactFlowNotPublishedException"` [404] `ContactFlowNotPublishedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactFlows.DescribeContactFlowRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowId` | `path` | `ContactFlowId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeContactFlowResponse` | `describeContactFlowResponseSchema` | `src/models/describe-contact-flow-response.ts` |
| `ContactFlowNotPublishedException` | `contactFlowNotPublishedExceptionSchema` | `src/models/contact-flow-not-published-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociatePhoneNumberContactFlow

- **Signature**: `disassociatePhoneNumberContactFlow(request: ContactFlows.DisassociatePhoneNumberContactFlowRequest, options?: RequestOptions): ApiPromise<string, ContactFlows.DisassociatePhoneNumberContactFlowError>`
- **Wire**: `DELETE /phone-number/{PhoneNumberId}/contact-flow`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactFlows.DisassociatePhoneNumberContactFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactFlows.DisassociatePhoneNumberContactFlowRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `phoneNumberId` | `path` | `PhoneNumberId` | `string` | yes |
| `instanceId` | `query` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listContactFlows

- **Signature**: `listContactFlows(request: ContactFlows.ListContactFlowsRequest, options?: RequestOptions): ApiPromise<ListContactFlowsResponse, ContactFlows.ListContactFlowsError>`
- **Wire**: `GET /contact-flows-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListContactFlowsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `ContactFlows.ListContactFlowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactFlows.ListContactFlowsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowTypes` | `query` | — | `ContactFlowTypeListContactFlows[]` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactFlowTypeListContactFlows` | `contactFlowTypeListContactFlowsSchema` | `src/models/contact-flow-type-list-contact-flows.ts` |
| `ListContactFlowsResponse` | `listContactFlowsResponseSchema` | `src/models/list-contact-flows-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

