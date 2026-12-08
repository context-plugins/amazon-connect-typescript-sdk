<!-- Generated file — do not edit; regenerated with the SDK. -->

# Contacts — operations

Accessor: `client.contacts` · Source: `src/resources/contacts.ts` · 43 operations · Request and error types: namespace `Contacts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchPutContact

- **Signature**: `batchPutContact(request: Contacts.BatchPutContactRequest, options?: RequestOptions): ApiPromise<BatchPutContactResponse, Contacts.BatchPutContactError>`
- **Wire**: `PUT /contact/batch/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchPutContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.BatchPutContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.BatchPutContactRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `ContactBatchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactBatchRequest` | `contactBatchRequestSchema` | `src/models/contact-batch-request.ts` |
| `BatchPutContactResponse` | `batchPutContactResponseSchema` | `src/models/batch-put-contact-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### createContact

- **Signature**: `createContact(request?: Contacts.CreateContactRequest, options?: RequestOptions): ApiPromise<CreateContactResponse, Contacts.CreateContactError>`
- **Wire**: `PUT /contact/create-contact`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.CreateContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.CreateContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactCreateContactRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactCreateContactRequest` | `contactCreateContactRequestSchema` | `src/models/contact-create-contact-request.ts` |
| `CreateContactResponse` | `createContactResponseSchema` | `src/models/create-contact-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createParticipant

- **Signature**: `createParticipant(request?: Contacts.CreateParticipantRequest, options?: RequestOptions): ApiPromise<CreateParticipantResponse, Contacts.CreateParticipantError>`
- **Wire**: `POST /contact/create-participant`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateParticipantResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.CreateParticipantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.CreateParticipantRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactCreateParticipantRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactCreateParticipantRequest` | `contactCreateParticipantRequestSchema` | `src/models/contact-create-participant-request.ts` |
| `CreateParticipantResponse` | `createParticipantResponseSchema` | `src/models/create-participant-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createPersistentContactAssociation

- **Signature**: `createPersistentContactAssociation(request: Contacts.CreatePersistentContactAssociationRequest, options?: RequestOptions): ApiPromise<CreatePersistentContactAssociationResponse, Contacts.CreatePersistentContactAssociationError>`
- **Wire**: `POST /contact/persistent-contact-association/{InstanceId}/{InitialContactId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePersistentContactAssociationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.CreatePersistentContactAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.CreatePersistentContactAssociationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `initialContactId` | `path` | `InitialContactId` | `string` | yes |
| `body` | `body` | — | `ContactPersistentContactAssociationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactPersistentContactAssociationRequest` | `contactPersistentContactAssociationRequestSchema` | `src/models/contact-persistent-contact-association-request.ts` |
| `CreatePersistentContactAssociationResponse` | `createPersistentContactAssociationResponseSchema` | `src/models/create-persistent-contact-association-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteContactData

- **Signature**: `deleteContactData(request: Contacts.DeleteContactDataRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.DeleteContactDataError>`
- **Wire**: `POST /contact/delete/{InstanceId}/{ContactId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.DeleteContactDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactNotTerminatedException"` [409] `ContactNotTerminatedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.DeleteContactDataRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `path` | `ContactId` | `string` | yes |
| `body` | `body` | — | `ContactDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactDeleteRequest` | `contactDeleteRequestSchema` | `src/models/contact-delete-request.ts` |
| `ContactNotTerminatedException` | `contactNotTerminatedExceptionSchema` | `src/models/contact-not-terminated-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeContact

- **Signature**: `describeContact(request: Contacts.DescribeContactRequest, options?: RequestOptions): ApiPromise<DescribeContactResponse, Contacts.DescribeContactError>`
- **Wire**: `GET /contacts/{InstanceId}/{ContactId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.DescribeContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.DescribeContactRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `path` | `ContactId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeContactResponse` | `describeContactResponseSchema` | `src/models/describe-contact-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### dismissUserContact

- **Signature**: `dismissUserContact(request: Contacts.DismissUserContactRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.DismissUserContactError>`
- **Wire**: `POST /users/{InstanceId}/{UserId}/contact`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.DismissUserContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.DismissUserContactRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userId` | `path` | `UserId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `UsersContactRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersContactRequest` | `usersContactRequestSchema` | `src/models/users-contact-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getContactAttributes

- **Signature**: `getContactAttributes(request: Contacts.GetContactAttributesRequest, options?: RequestOptions): ApiPromise<GetContactAttributesResponse, Contacts.GetContactAttributesError>`
- **Wire**: `GET /contact/attributes/{InstanceId}/{InitialContactId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetContactAttributesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.GetContactAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.GetContactAttributesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `initialContactId` | `path` | `InitialContactId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetContactAttributesResponse` | `getContactAttributesResponseSchema` | `src/models/get-contact-attributes-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listAssociatedContacts

- **Signature**: `listAssociatedContacts(request: Contacts.ListAssociatedContactsRequest, options?: RequestOptions): ApiPromise<ListAssociatedContactsResponse, Contacts.ListAssociatedContactsError>`
- **Wire**: `GET /contact/associated/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssociatedContactsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.ListAssociatedContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ListAssociatedContactsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `query` | — | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAssociatedContactsResponse` | `listAssociatedContactsResponseSchema` | `src/models/list-associated-contacts-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listContactReferences

- **Signature**: `listContactReferences(request: Contacts.ListContactReferencesRequest, options?: RequestOptions): ApiPromise<ListContactReferencesResponse, Contacts.ListContactReferencesError>`
- **Wire**: `GET /contact/references/{InstanceId}/{ContactId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListContactReferencesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.ListContactReferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ListContactReferencesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `path` | `ContactId` | `string` | yes |
| `referenceTypes` | `query` | — | `ReferenceType[]` | yes |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReferenceType` | `referenceTypeSchema` | `src/models/reference-type.ts` |
| `ListContactReferencesResponse` | `listContactReferencesResponseSchema` | `src/models/list-contact-references-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listRealtimeContactAnalysisSegmentsV2

- **Signature**: `listRealtimeContactAnalysisSegmentsV2(request: Contacts.ListRealtimeContactAnalysisSegmentsV2Request, options?: RequestOptions): ApiPromise<ListRealtimeContactAnalysisSegmentsV2Response, Contacts.ListRealtimeContactAnalysisSegmentsV2Error>`
- **Wire**: `POST /contact/list-real-time-analysis-segments-v2/{InstanceId}/{ContactId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRealtimeContactAnalysisSegmentsV2Response`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.ListRealtimeContactAnalysisSegmentsV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"outputTypeNotFoundException"` [404] `OutputTypeNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ListRealtimeContactAnalysisSegmentsV2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `path` | `ContactId` | `string` | yes |
| `body` | `body` | — | `ContactListRealTimeAnalysisSegmentsV2Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactListRealTimeAnalysisSegmentsV2Request` | `contactListRealTimeAnalysisSegmentsV2RequestSchema` | `src/models/contact-list-real-time-analysis-segments-v2-request.ts` |
| `ListRealtimeContactAnalysisSegmentsV2Response` | `listRealtimeContactAnalysisSegmentsV2ResponseSchema` | `src/models/list-realtime-contact-analysis-segments-v2-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `OutputTypeNotFoundException` | `outputTypeNotFoundExceptionSchema` | `src/models/output-type-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### monitorContact

- **Signature**: `monitorContact(request?: Contacts.MonitorContactRequest, options?: RequestOptions): ApiPromise<MonitorContactResponse, Contacts.MonitorContactError>`
- **Wire**: `POST /contact/monitor`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MonitorContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.MonitorContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.MonitorContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactMonitorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactMonitorRequest` | `contactMonitorRequestSchema` | `src/models/contact-monitor-request.ts` |
| `MonitorContactResponse` | `monitorContactResponseSchema` | `src/models/monitor-contact-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### pauseContact

- **Signature**: `pauseContact(request?: Contacts.PauseContactRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.PauseContactError>`
- **Wire**: `POST /contact/pause`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.PauseContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.PauseContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactPauseRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactPauseRequest` | `contactPauseRequestSchema` | `src/models/contact-pause-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### resumeContact

- **Signature**: `resumeContact(request?: Contacts.ResumeContactRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.ResumeContactError>`
- **Wire**: `POST /contact/resume`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.ResumeContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ResumeContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactResumeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactResumeRequest` | `contactResumeRequestSchema` | `src/models/contact-resume-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### resumeContactRecording

- **Signature**: `resumeContactRecording(request?: Contacts.ResumeContactRecordingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.ResumeContactRecordingError>`
- **Wire**: `POST /contact/resume-recording`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.ResumeContactRecordingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidActiveRegionException"` [400] `InvalidActiveRegionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ResumeContactRecordingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactResumeRecordingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactResumeRecordingRequest` | `contactResumeRecordingRequestSchema` | `src/models/contact-resume-recording-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidActiveRegionException` | `invalidActiveRegionExceptionSchema` | `src/models/invalid-active-region-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### searchContacts

- **Signature**: `searchContacts(request?: Contacts.SearchContactsRequestParams, options?: RequestOptions): ApiPromise<SearchContactsResponse, Contacts.SearchContactsError>`
- **Wire**: `POST /search-contacts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchContactsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.SearchContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.SearchContactsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchContactsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchContactsRequest` | `searchContactsRequestSchema` | `src/models/search-contacts-request.ts` |
| `SearchContactsResponse` | `searchContactsResponseSchema` | `src/models/search-contacts-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startAssistantContact

- **Signature**: `startAssistantContact(request?: Contacts.StartAssistantContactRequest, options?: RequestOptions): ApiPromise<StartAssistantContactResponse, Contacts.StartAssistantContactError>`
- **Wire**: `PUT /contact/assistant`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartAssistantContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartAssistantContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartAssistantContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactAssistantRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactAssistantRequest` | `contactAssistantRequestSchema` | `src/models/contact-assistant-request.ts` |
| `StartAssistantContactResponse` | `startAssistantContactResponseSchema` | `src/models/start-assistant-contact-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### startChatContact

- **Signature**: `startChatContact(request?: Contacts.StartChatContactRequest, options?: RequestOptions): ApiPromise<StartChatContactResponse, Contacts.StartChatContactError>`
- **Wire**: `PUT /contact/chat`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartChatContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartChatContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartChatContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactChatRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactChatRequest` | `contactChatRequestSchema` | `src/models/contact-chat-request.ts` |
| `StartChatContactResponse` | `startChatContactResponseSchema` | `src/models/start-chat-contact-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### startContactConversationalAnalyticsJob

- **Signature**: `startContactConversationalAnalyticsJob(request: Contacts.StartContactConversationalAnalyticsJobRequest, options?: RequestOptions): ApiPromise<StartContactConversationalAnalyticsJobResponse, Contacts.StartContactConversationalAnalyticsJobError>`
- **Wire**: `POST /contact/start-conversational-analytics-job/{InstanceId}/{ContactId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartContactConversationalAnalyticsJobResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartContactConversationalAnalyticsJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartContactConversationalAnalyticsJobRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `path` | `ContactId` | `string` | yes |
| `body` | `body` | — | `ContactStartConversationalAnalyticsJobRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactStartConversationalAnalyticsJobRequest` | `contactStartConversationalAnalyticsJobRequestSchema` | `src/models/contact-start-conversational-analytics-job-request.ts` |
| `StartContactConversationalAnalyticsJobResponse` | `startContactConversationalAnalyticsJobResponseSchema` | `src/models/start-contact-conversational-analytics-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startContactMediaProcessing

- **Signature**: `startContactMediaProcessing(request?: Contacts.StartContactMediaProcessingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.StartContactMediaProcessingError>`
- **Wire**: `POST /contact/start-contact-media-processing`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartContactMediaProcessingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartContactMediaProcessingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactStartContactMediaProcessingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactStartContactMediaProcessingRequest` | `contactStartContactMediaProcessingRequestSchema` | `src/models/contact-start-contact-media-processing-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### startContactRecording

- **Signature**: `startContactRecording(request?: Contacts.StartContactRecordingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.StartContactRecordingError>`
- **Wire**: `POST /contact/start-recording`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartContactRecordingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidActiveRegionException"` [400] `InvalidActiveRegionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartContactRecordingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactStartRecordingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactStartRecordingRequest` | `contactStartRecordingRequestSchema` | `src/models/contact-start-recording-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidActiveRegionException` | `invalidActiveRegionExceptionSchema` | `src/models/invalid-active-region-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### startContactStreaming

- **Signature**: `startContactStreaming(request?: Contacts.StartContactStreamingRequest, options?: RequestOptions): ApiPromise<StartContactStreamingResponse, Contacts.StartContactStreamingError>`
- **Wire**: `POST /contact/start-streaming`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartContactStreamingResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartContactStreamingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartContactStreamingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactStartStreamingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactStartStreamingRequest` | `contactStartStreamingRequestSchema` | `src/models/contact-start-streaming-request.ts` |
| `StartContactStreamingResponse` | `startContactStreamingResponseSchema` | `src/models/start-contact-streaming-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### startEmailContact

- **Signature**: `startEmailContact(request?: Contacts.StartEmailContactRequest, options?: RequestOptions): ApiPromise<StartEmailContactResponse, Contacts.StartEmailContactError>`
- **Wire**: `PUT /contact/email`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartEmailContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartEmailContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartEmailContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactEmailRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactEmailRequest` | `contactEmailRequestSchema` | `src/models/contact-email-request.ts` |
| `StartEmailContactResponse` | `startEmailContactResponseSchema` | `src/models/start-email-contact-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startOutboundChatContact

- **Signature**: `startOutboundChatContact(request?: Contacts.StartOutboundChatContactRequest, options?: RequestOptions): ApiPromise<StartOutboundChatContactResponse, Contacts.StartOutboundChatContactError>`
- **Wire**: `PUT /contact/outbound-chat`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartOutboundChatContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartOutboundChatContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartOutboundChatContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactOutboundChatRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactOutboundChatRequest` | `contactOutboundChatRequestSchema` | `src/models/contact-outbound-chat-request.ts` |
| `StartOutboundChatContactResponse` | `startOutboundChatContactResponseSchema` | `src/models/start-outbound-chat-contact-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### startOutboundEmailContact

- **Signature**: `startOutboundEmailContact(request?: Contacts.StartOutboundEmailContactRequest, options?: RequestOptions): ApiPromise<StartOutboundEmailContactResponse, Contacts.StartOutboundEmailContactError>`
- **Wire**: `PUT /contact/outbound-email`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartOutboundEmailContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartOutboundEmailContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartOutboundEmailContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactOutboundEmailRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactOutboundEmailRequest` | `contactOutboundEmailRequestSchema` | `src/models/contact-outbound-email-request.ts` |
| `StartOutboundEmailContactResponse` | `startOutboundEmailContactResponseSchema` | `src/models/start-outbound-email-contact-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startOutboundVoiceContact

- **Signature**: `startOutboundVoiceContact(request?: Contacts.StartOutboundVoiceContactRequest, options?: RequestOptions): ApiPromise<StartOutboundVoiceContactResponse, Contacts.StartOutboundVoiceContactError>`
- **Wire**: `PUT /contact/outbound-voice`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartOutboundVoiceContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartOutboundVoiceContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"destinationNotAllowedException"` [403] `DestinationNotAllowedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartOutboundVoiceContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactOutboundVoiceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactOutboundVoiceRequest` | `contactOutboundVoiceRequestSchema` | `src/models/contact-outbound-voice-request.ts` |
| `StartOutboundVoiceContactResponse` | `startOutboundVoiceContactResponseSchema` | `src/models/start-outbound-voice-contact-response.ts` |
| `DestinationNotAllowedException` | `destinationNotAllowedExceptionSchema` | `src/models/destination-not-allowed-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### startScreenSharing

- **Signature**: `startScreenSharing(request?: Contacts.StartScreenSharingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.StartScreenSharingError>`
- **Wire**: `PUT /contact/screen-sharing`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartScreenSharingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartScreenSharingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactScreenSharingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactScreenSharingRequest` | `contactScreenSharingRequestSchema` | `src/models/contact-screen-sharing-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startTaskContact

- **Signature**: `startTaskContact(request?: Contacts.StartTaskContactRequest, options?: RequestOptions): ApiPromise<StartTaskContactResponse, Contacts.StartTaskContactError>`
- **Wire**: `PUT /contact/task`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartTaskContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartTaskContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartTaskContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactTaskRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactTaskRequest` | `contactTaskRequestSchema` | `src/models/contact-task-request.ts` |
| `StartTaskContactResponse` | `startTaskContactResponseSchema` | `src/models/start-task-contact-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startWebRtcContact

- **Signature**: `startWebRtcContact(request?: Contacts.StartWebRtcContactRequest, options?: RequestOptions): ApiPromise<StartWebRtcContactResponse, Contacts.StartWebRtcContactError>`
- **Wire**: `PUT /contact/webrtc`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartWebRtcContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StartWebRtcContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StartWebRtcContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactWebrtcRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactWebrtcRequest` | `contactWebrtcRequestSchema` | `src/models/contact-webrtc-request.ts` |
| `StartWebRtcContactResponse` | `startWebRtcContactResponseSchema` | `src/models/start-web-rtc-contact-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### stopContact

- **Signature**: `stopContact(request?: Contacts.StopContactRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.StopContactError>`
- **Wire**: `POST /contact/stop`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StopContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactNotFoundException"` [410] `ContactNotFoundException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidActiveRegionException"` [400] `InvalidActiveRegionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StopContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactStopRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactStopRequest` | `contactStopRequestSchema` | `src/models/contact-stop-request.ts` |
| `ContactNotFoundException` | `contactNotFoundExceptionSchema` | `src/models/contact-not-found-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidActiveRegionException` | `invalidActiveRegionExceptionSchema` | `src/models/invalid-active-region-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### stopContactMediaProcessing

- **Signature**: `stopContactMediaProcessing(request?: Contacts.StopContactMediaProcessingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.StopContactMediaProcessingError>`
- **Wire**: `POST /contact/stop-contact-media-processing`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StopContactMediaProcessingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StopContactMediaProcessingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactStopContactMediaProcessingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactStopContactMediaProcessingRequest` | `contactStopContactMediaProcessingRequestSchema` | `src/models/contact-stop-contact-media-processing-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### stopContactRecording

- **Signature**: `stopContactRecording(request?: Contacts.StopContactRecordingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.StopContactRecordingError>`
- **Wire**: `POST /contact/stop-recording`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StopContactRecordingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidActiveRegionException"` [400] `InvalidActiveRegionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StopContactRecordingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactStopRecordingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactStopRecordingRequest` | `contactStopRecordingRequestSchema` | `src/models/contact-stop-recording-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidActiveRegionException` | `invalidActiveRegionExceptionSchema` | `src/models/invalid-active-region-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### stopContactStreaming

- **Signature**: `stopContactStreaming(request?: Contacts.StopContactStreamingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.StopContactStreamingError>`
- **Wire**: `POST /contact/stop-streaming`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.StopContactStreamingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.StopContactStreamingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactStopStreamingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactStopStreamingRequest` | `contactStopStreamingRequestSchema` | `src/models/contact-stop-streaming-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### suspendContactRecording

- **Signature**: `suspendContactRecording(request?: Contacts.SuspendContactRecordingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.SuspendContactRecordingError>`
- **Wire**: `POST /contact/suspend-recording`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.SuspendContactRecordingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidActiveRegionException"` [400] `InvalidActiveRegionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.SuspendContactRecordingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactSuspendRecordingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactSuspendRecordingRequest` | `contactSuspendRecordingRequestSchema` | `src/models/contact-suspend-recording-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidActiveRegionException` | `invalidActiveRegionExceptionSchema` | `src/models/invalid-active-region-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### tagContact

- **Signature**: `tagContact(request?: Contacts.TagContactRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.TagContactError>`
- **Wire**: `POST /contact/tags`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.TagContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidActiveRegionException"` [400] `InvalidActiveRegionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.TagContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactTagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactTagsRequest` | `contactTagsRequestSchema` | `src/models/contact-tags-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidActiveRegionException` | `invalidActiveRegionExceptionSchema` | `src/models/invalid-active-region-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### transferContact

- **Signature**: `transferContact(request?: Contacts.TransferContactRequest, options?: RequestOptions): ApiPromise<TransferContactResponse, Contacts.TransferContactError>`
- **Wire**: `POST /contact/transfer`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TransferContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.TransferContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.TransferContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactTransferRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactTransferRequest` | `contactTransferRequestSchema` | `src/models/contact-transfer-request.ts` |
| `TransferContactResponse` | `transferContactResponseSchema` | `src/models/transfer-contact-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### untagContact

- **Signature**: `untagContact(request: Contacts.UntagContactRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.UntagContactError>`
- **Wire**: `DELETE /contact/tags/{InstanceId}/{ContactId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.UntagContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidActiveRegionException"` [400] `InvalidActiveRegionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UntagContactRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contactId` | `path` | `ContactId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `tagKeys` | `query` | `TagKeys` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidActiveRegionException` | `invalidActiveRegionExceptionSchema` | `src/models/invalid-active-region-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateContact

- **Signature**: `updateContact(request: Contacts.UpdateContactRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.UpdateContactError>`
- **Wire**: `POST /contacts/{InstanceId}/{ContactId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.UpdateContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidActiveRegionException"` [400] `InvalidActiveRegionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UpdateContactRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `path` | `ContactId` | `string` | yes |
| `body` | `body` | — | `ContactsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsRequest` | `contactsRequestSchema` | `src/models/contacts-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidActiveRegionException` | `invalidActiveRegionExceptionSchema` | `src/models/invalid-active-region-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateContactAttributes

- **Signature**: `updateContactAttributes(request?: Contacts.UpdateContactAttributesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.UpdateContactAttributesError>`
- **Wire**: `POST /contact/attributes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.UpdateContactAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidActiveRegionException"` [400] `InvalidActiveRegionException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UpdateContactAttributesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactAttributesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactAttributesRequest` | `contactAttributesRequestSchema` | `src/models/contact-attributes-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidActiveRegionException` | `invalidActiveRegionExceptionSchema` | `src/models/invalid-active-region-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateContactSchedule

- **Signature**: `updateContactSchedule(request?: Contacts.UpdateContactScheduleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.UpdateContactScheduleError>`
- **Wire**: `POST /contact/schedule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.UpdateContactScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UpdateContactScheduleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactScheduleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactScheduleRequest` | `contactScheduleRequestSchema` | `src/models/contact-schedule-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateContactTaskTemplate

- **Signature**: `updateContactTaskTemplate(request?: Contacts.UpdateContactTaskTemplateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.UpdateContactTaskTemplateError>`
- **Wire**: `POST /contact/task-template`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.UpdateContactTaskTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UpdateContactTaskTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactTaskTemplateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactTaskTemplateRequest` | `contactTaskTemplateRequestSchema` | `src/models/contact-task-template-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### updateParticipantAuthentication

- **Signature**: `updateParticipantAuthentication(request?: Contacts.UpdateParticipantAuthenticationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.UpdateParticipantAuthenticationError>`
- **Wire**: `POST /contact/update-participant-authentication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.UpdateParticipantAuthenticationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UpdateParticipantAuthenticationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactUpdateParticipantAuthenticationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactUpdateParticipantAuthenticationRequest` | `contactUpdateParticipantAuthenticationRequestSchema` | `src/models/contact-update-participant-authentication-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateParticipantRoleConfig

- **Signature**: `updateParticipantRoleConfig(request: Contacts.UpdateParticipantRoleConfigRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.UpdateParticipantRoleConfigError>`
- **Wire**: `PUT /contact/participant-role-config/{InstanceId}/{ContactId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Contacts.UpdateParticipantRoleConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UpdateParticipantRoleConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `path` | `ContactId` | `string` | yes |
| `body` | `body` | — | `ContactParticipantRoleConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactParticipantRoleConfigRequest` | `contactParticipantRoleConfigRequestSchema` | `src/models/contact-participant-role-config-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

