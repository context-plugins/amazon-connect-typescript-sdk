<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 197 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### activateEvaluationForm

- **Signature**: `activateEvaluationForm(request: Operations.ActivateEvaluationFormRequest, options?: RequestOptions): ApiPromise<ActivateEvaluationFormResponse, Operations.ActivateEvaluationFormError>`
- **Wire**: `POST /evaluation-forms/{InstanceId}/{EvaluationFormId}/activate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActivateEvaluationFormResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ActivateEvaluationFormError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ActivateEvaluationFormRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationFormId` | `path` | `EvaluationFormId` | `string` | yes |
| `body` | `body` | — | `EvaluationFormsActivateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluationFormsActivateRequest` | `evaluationFormsActivateRequestSchema` | `src/models/evaluation-forms-activate-request.ts` |
| `ActivateEvaluationFormResponse` | `activateEvaluationFormResponseSchema` | `src/models/activate-evaluation-form-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateApprovedOrigin

- **Signature**: `associateApprovedOrigin(request: Operations.AssociateApprovedOriginRequest, options?: RequestOptions): ApiPromise<string, Operations.AssociateApprovedOriginError>`
- **Wire**: `PUT /instance/{InstanceId}/approved-origin`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateApprovedOriginError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateApprovedOriginRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceApprovedOriginRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceApprovedOriginRequest` | `instanceApprovedOriginRequestSchema` | `src/models/instance-approved-origin-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateBot

- **Signature**: `associateBot(request: Operations.AssociateBotRequest, options?: RequestOptions): ApiPromise<string, Operations.AssociateBotError>`
- **Wire**: `PUT /instance/{InstanceId}/bot`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateBotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateBotRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceBotRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceBotRequest` | `instanceBotRequestSchema` | `src/models/instance-bot-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### associateContactWithUser

- **Signature**: `associateContactWithUser(request: Operations.AssociateContactWithUserRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AssociateContactWithUserError>`
- **Wire**: `POST /contacts/{InstanceId}/{ContactId}/associate-user`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateContactWithUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateContactWithUserRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `path` | `ContactId` | `string` | yes |
| `body` | `body` | — | `ContactsAssociateUserRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsAssociateUserRequest` | `contactsAssociateUserRequestSchema` | `src/models/contacts-associate-user-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateDefaultVocabulary

- **Signature**: `associateDefaultVocabulary(request: Operations.AssociateDefaultVocabularyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AssociateDefaultVocabularyError>`
- **Wire**: `PUT /default-vocabulary/{InstanceId}/{LanguageCode}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateDefaultVocabularyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateDefaultVocabularyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `languageCode` | `path` | `LanguageCode` | `LanguageCodeAssociateDefaultVocabulary` | yes |
| `body` | `body` | — | `DefaultVocabularyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LanguageCodeAssociateDefaultVocabulary` | `languageCodeAssociateDefaultVocabularySchema` | `src/models/language-code-associate-default-vocabulary.ts` |
| `DefaultVocabularyRequest` | `defaultVocabularyRequestSchema` | `src/models/default-vocabulary-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateEmailAddressAlias

- **Signature**: `associateEmailAddressAlias(request: Operations.AssociateEmailAddressAliasRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.AssociateEmailAddressAliasError>`
- **Wire**: `POST /email-addresses/{InstanceId}/{EmailAddressId}/associate-alias`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateEmailAddressAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateEmailAddressAliasRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `emailAddressId` | `path` | `EmailAddressId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `EmailAddressesAssociateAliasRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EmailAddressesAssociateAliasRequest` | `emailAddressesAssociateAliasRequestSchema` | `src/models/email-addresses-associate-alias-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateHoursOfOperations

- **Signature**: `associateHoursOfOperations(request: Operations.AssociateHoursOfOperationsRequest, options?: RequestOptions): ApiPromise<string, Operations.AssociateHoursOfOperationsError>`
- **Wire**: `POST /hours-of-operations/{InstanceId}/{HoursOfOperationId}/associate-hours`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateHoursOfOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conditionalOperationFailedException"` [409] `ConditionalOperationFailedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateHoursOfOperationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |
| `body` | `body` | — | `HoursOfOperationsAssociateHoursRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HoursOfOperationsAssociateHoursRequest` | `hoursOfOperationsAssociateHoursRequestSchema` | `src/models/hours-of-operations-associate-hours-request.ts` |
| `ConditionalOperationFailedException` | `conditionalOperationFailedExceptionSchema` | `src/models/conditional-operation-failed-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateLambdaFunction

- **Signature**: `associateLambdaFunction(request: Operations.AssociateLambdaFunctionRequest, options?: RequestOptions): ApiPromise<string, Operations.AssociateLambdaFunctionError>`
- **Wire**: `PUT /instance/{InstanceId}/lambda-function`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateLambdaFunctionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateLambdaFunctionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceLambdaFunctionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceLambdaFunctionRequest` | `instanceLambdaFunctionRequestSchema` | `src/models/instance-lambda-function-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateLexBot

- **Signature**: `associateLexBot(request: Operations.AssociateLexBotRequest, options?: RequestOptions): ApiPromise<string, Operations.AssociateLexBotError>`
- **Wire**: `PUT /instance/{InstanceId}/lex-bot`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateLexBotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateLexBotRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceLexBotRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceLexBotRequest` | `instanceLexBotRequestSchema` | `src/models/instance-lex-bot-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateQueueEmailAddresses

- **Signature**: `associateQueueEmailAddresses(request: Operations.AssociateQueueEmailAddressesRequest, options?: RequestOptions): ApiPromise<string, Operations.AssociateQueueEmailAddressesError>`
- **Wire**: `POST /queues/{InstanceId}/{QueueId}/associate-email-addresses`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateQueueEmailAddressesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateQueueEmailAddressesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `body` | `body` | — | `QueuesAssociateEmailAddressesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesAssociateEmailAddressesRequest` | `queuesAssociateEmailAddressesRequestSchema` | `src/models/queues-associate-email-addresses-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### associateQueueQuickConnects

- **Signature**: `associateQueueQuickConnects(request: Operations.AssociateQueueQuickConnectsRequest, options?: RequestOptions): ApiPromise<string, Operations.AssociateQueueQuickConnectsError>`
- **Wire**: `POST /queues/{InstanceId}/{QueueId}/associate-quick-connects`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateQueueQuickConnectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateQueueQuickConnectsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `body` | `body` | — | `QueuesAssociateQuickConnectsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesAssociateQuickConnectsRequest` | `queuesAssociateQuickConnectsRequestSchema` | `src/models/queues-associate-quick-connects-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### associateRoutingProfileQueues

- **Signature**: `associateRoutingProfileQueues(request: Operations.AssociateRoutingProfileQueuesRequest, options?: RequestOptions): ApiPromise<string, Operations.AssociateRoutingProfileQueuesError>`
- **Wire**: `POST /routing-profiles/{InstanceId}/{RoutingProfileId}/associate-queues`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateRoutingProfileQueuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateRoutingProfileQueuesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `routingProfileId` | `path` | `RoutingProfileId` | `string` | yes |
| `body` | `body` | — | `RoutingProfilesAssociateQueuesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingProfilesAssociateQueuesRequest` | `routingProfilesAssociateQueuesRequestSchema` | `src/models/routing-profiles-associate-queues-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateSecurityKey

- **Signature**: `associateSecurityKey(request: Operations.AssociateSecurityKeyRequest, options?: RequestOptions): ApiPromise<AssociateSecurityKeyResponse, Operations.AssociateSecurityKeyError>`
- **Wire**: `PUT /instance/{InstanceId}/security-key`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateSecurityKeyResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateSecurityKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateSecurityKeyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceSecurityKeyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceSecurityKeyRequest` | `instanceSecurityKeyRequestSchema` | `src/models/instance-security-key-request.ts` |
| `AssociateSecurityKeyResponse` | `associateSecurityKeyResponseSchema` | `src/models/associate-security-key-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateSecurityProfiles

- **Signature**: `associateSecurityProfiles(request: Operations.AssociateSecurityProfilesRequestParams, options?: RequestOptions): ApiPromise<string, Operations.AssociateSecurityProfilesError>`
- **Wire**: `POST /associate-security-profiles/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateSecurityProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conditionalOperationFailedException"` [409] `ConditionalOperationFailedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateSecurityProfilesRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `AssociateSecurityProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssociateSecurityProfilesRequest` | `associateSecurityProfilesRequestSchema` | `src/models/associate-security-profiles-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConditionalOperationFailedException` | `conditionalOperationFailedExceptionSchema` | `src/models/conditional-operation-failed-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### associateUserProficiencies

- **Signature**: `associateUserProficiencies(request: Operations.AssociateUserProficienciesRequest, options?: RequestOptions): ApiPromise<string, Operations.AssociateUserProficienciesError>`
- **Wire**: `POST /users/{InstanceId}/{UserId}/associate-proficiencies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateUserProficienciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateUserProficienciesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `userId` | `path` | `UserId` | `string` | yes |
| `body` | `body` | — | `UsersAssociateProficienciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersAssociateProficienciesRequest` | `usersAssociateProficienciesRequestSchema` | `src/models/users-associate-proficiencies-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### associateWorkspace

- **Signature**: `associateWorkspace(request: Operations.AssociateWorkspaceRequest, options?: RequestOptions): ApiPromise<AssociateWorkspaceResponse, Operations.AssociateWorkspaceError>`
- **Wire**: `POST /workspaces/{InstanceId}/{WorkspaceId}/associate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateWorkspaceResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.AssociateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"duplicateResourceException"` [409] `DuplicateResourceException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateWorkspaceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `body` | `body` | — | `WorkspacesAssociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesAssociateRequest` | `workspacesAssociateRequestSchema` | `src/models/workspaces-associate-request.ts` |
| `AssociateWorkspaceResponse` | `associateWorkspaceResponseSchema` | `src/models/associate-workspace-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DuplicateResourceException` | `duplicateResourceExceptionSchema` | `src/models/duplicate-resource-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchCreateRelatedItem

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchCreateRelatedItem(request?: Operations.BatchCreateRelatedItemRequest, options?: RequestOptions): ApiPromise<BatchCreateRelatedItemResponse, Operations.BatchCreateRelatedItemError>`
- **Wire**: `POST /cases:batchCreateRelatedItem`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchCreateRelatedItemResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.BatchCreateRelatedItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesServiceQuotaExceededException"` [402] `CasesServiceQuotaExceededException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchCreateRelatedItemRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CasesBatchCreateRelatedItemRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CasesBatchCreateRelatedItemRequest` | `casesBatchCreateRelatedItemRequestSchema` | `src/models/cases-batch-create-related-item-request.ts` |
| `BatchCreateRelatedItemResponse` | `batchCreateRelatedItemResponseSchema` | `src/models/batch-create-related-item-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesServiceQuotaExceededException` | `casesServiceQuotaExceededExceptionSchema` | `src/models/cases-service-quota-exceeded-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetCalculatedAttributeForProfile

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchGetCalculatedAttributeForProfile(request: Operations.BatchGetCalculatedAttributeForProfileRequest, options?: RequestOptions): ApiPromise<BatchGetCalculatedAttributeForProfileResponse, Operations.BatchGetCalculatedAttributeForProfileApiError>`
- **Wire**: `POST /domains/{DomainName}/calculated-attributes/{CalculatedAttributeName}/batch-get-for-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetCalculatedAttributeForProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.BatchGetCalculatedAttributeForProfileApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetCalculatedAttributeForProfileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `calculatedAttributeName` | `path` | `CalculatedAttributeName` | `string` | yes |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsCalculatedAttributesBatchGetForProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCalculatedAttributesBatchGetForProfilesRequest` | `domainsCalculatedAttributesBatchGetForProfilesRequestSchema` | `src/models/domains-calculated-attributes-batch-get-for-profiles-request.ts` |
| `BatchGetCalculatedAttributeForProfileResponse` | `batchGetCalculatedAttributeForProfileResponseSchema` | `src/models/batch-get-calculated-attribute-for-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchGetCaseRule

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchGetCaseRule(request: Operations.BatchGetCaseRuleRequest, options?: RequestOptions): ApiPromise<BatchGetCaseRuleResponse, Operations.BatchGetCaseRuleError>`
- **Wire**: `POST /domains/{domainId}/rules-batch`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetCaseRuleResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.BatchGetCaseRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetCaseRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `DomainsRulesBatchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsRulesBatchRequest` | `domainsRulesBatchRequestSchema` | `src/models/domains-rules-batch-request.ts` |
| `BatchGetCaseRuleResponse` | `batchGetCaseRuleResponseSchema` | `src/models/batch-get-case-rule-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetField

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchGetField(request: Operations.BatchGetFieldRequest, options?: RequestOptions): ApiPromise<BatchGetFieldResponse, Operations.BatchGetFieldError>`
- **Wire**: `POST /domains/{domainId}/fields-batch`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetFieldResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.BatchGetFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetFieldRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `DomainsFieldsBatchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsFieldsBatchRequest` | `domainsFieldsBatchRequestSchema` | `src/models/domains-fields-batch-request.ts` |
| `BatchGetFieldResponse` | `batchGetFieldResponseSchema` | `src/models/batch-get-field-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetFlowAssociation

- **Signature**: `batchGetFlowAssociation(request: Operations.BatchGetFlowAssociationRequest, options?: RequestOptions): ApiPromise<BatchGetFlowAssociationResponse, Operations.BatchGetFlowAssociationError>`
- **Wire**: `POST /flow-associations-batch/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetFlowAssociationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.BatchGetFlowAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetFlowAssociationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `FlowAssociationsBatchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FlowAssociationsBatchRequest` | `flowAssociationsBatchRequestSchema` | `src/models/flow-associations-batch-request.ts` |
| `BatchGetFlowAssociationResponse` | `batchGetFlowAssociationResponseSchema` | `src/models/batch-get-flow-association-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchGetProfile

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchGetProfile(request: Operations.BatchGetProfileRequest, options?: RequestOptions): ApiPromise<BatchGetProfileResponse, Operations.BatchGetProfileApiError>`
- **Wire**: `POST /domains/{DomainName}/batch-get-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.BatchGetProfileApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsBatchGetProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsBatchGetProfilesRequest` | `domainsBatchGetProfilesRequestSchema` | `src/models/domains-batch-get-profiles-request.ts` |
| `BatchGetProfileResponse` | `batchGetProfileResponseSchema` | `src/models/batch-get-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchPutFieldOptions

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchPutFieldOptions(request: Operations.BatchPutFieldOptionsRequest, options?: RequestOptions): ApiPromise<BatchPutFieldOptionsResponse, Operations.BatchPutFieldOptionsError>`
- **Wire**: `PUT /domains/{domainId}/fields/{fieldId}/options`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchPutFieldOptionsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.BatchPutFieldOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesServiceQuotaExceededException"` [402] `CasesServiceQuotaExceededException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchPutFieldOptionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `fieldId` | `path` | `string` | yes |
| `body` | `body` | `DomainsFieldsOptionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsFieldsOptionsRequest` | `domainsFieldsOptionsRequestSchema` | `src/models/domains-fields-options-request.ts` |
| `BatchPutFieldOptionsResponse` | `batchPutFieldOptionsResponseSchema` | `src/models/batch-put-field-options-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesServiceQuotaExceededException` | `casesServiceQuotaExceededExceptionSchema` | `src/models/cases-service-quota-exceeded-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchUpdateCase

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchUpdateCase(request?: Operations.BatchUpdateCaseRequest, options?: RequestOptions): ApiPromise<BatchUpdateCaseResponse, Operations.BatchUpdateCaseError>`
- **Wire**: `PUT /cases:batchUpdateCase`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchUpdateCaseResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.BatchUpdateCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchUpdateCaseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CasesBatchUpdateCaseRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CasesBatchUpdateCaseRequest` | `casesBatchUpdateCaseRequestSchema` | `src/models/cases-batch-update-case-request.ts` |
| `BatchUpdateCaseResponse` | `batchUpdateCaseResponseSchema` | `src/models/batch-update-case-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createAttachedFile

- **Signature**: `createAttachedFile(request: Operations.CreateAttachedFileRequest, options?: RequestOptions): ApiPromise<CreateAttachedFileResponse, Operations.CreateAttachedFileError>`
- **Wire**: `PUT /attached-files/{InstanceId}/files`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAttachedFileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.CreateAttachedFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateAttachedFileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `associatedResourceArn` | `query` | — | `string` | yes |
| `body` | `body` | — | `AttachedFilesFilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttachedFilesFilesRequest` | `attachedFilesFilesRequestSchema` | `src/models/attached-files-files-request.ts` |
| `CreateAttachedFileResponse` | `createAttachedFileResponseSchema` | `src/models/create-attached-file-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createAuthCode

- **Signature**: `createAuthCode(request: Operations.CreateAuthCodeRequest, options?: RequestOptions): ApiPromise<CreateAuthCodeResponse, Operations.CreateAuthCodeError>`
- **Wire**: `POST /auth/code/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAuthCodeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.CreateAuthCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateAuthCodeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `AuthCodeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthCodeRequest` | `authCodeRequestSchema` | `src/models/auth-code-request.ts` |
| `CreateAuthCodeResponse` | `createAuthCodeResponseSchema` | `src/models/create-auth-code-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createPushNotificationRegistration

- **Signature**: `createPushNotificationRegistration(request: Operations.CreatePushNotificationRegistrationRequest, options?: RequestOptions): ApiPromise<CreatePushNotificationRegistrationResponse, Operations.CreatePushNotificationRegistrationError>`
- **Wire**: `PUT /push-notification/{InstanceId}/registrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePushNotificationRegistrationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.CreatePushNotificationRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreatePushNotificationRegistrationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `PushNotificationRegistrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PushNotificationRegistrationsRequest` | `pushNotificationRegistrationsRequestSchema` | `src/models/push-notification-registrations-request.ts` |
| `CreatePushNotificationRegistrationResponse` | `createPushNotificationRegistrationResponseSchema` | `src/models/create-push-notification-registration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createSegmentEstimate

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSegmentEstimate(request: Operations.CreateSegmentEstimateRequest, options?: RequestOptions): ApiPromise<CreateSegmentEstimateResponse, Operations.CreateSegmentEstimateError>`
- **Wire**: `POST /domains/{DomainName}/segment-estimates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSegmentEstimateResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.CreateSegmentEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateSegmentEstimateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsSegmentEstimatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsSegmentEstimatesRequest` | `domainsSegmentEstimatesRequestSchema` | `src/models/domains-segment-estimates-request.ts` |
| `CreateSegmentEstimateResponse` | `createSegmentEstimateResponseSchema` | `src/models/create-segment-estimate-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createSegmentSnapshot

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSegmentSnapshot(request: Operations.CreateSegmentSnapshotRequest, options?: RequestOptions): ApiPromise<CreateSegmentSnapshotResponse, Operations.CreateSegmentSnapshotError>`
- **Wire**: `POST /domains/{DomainName}/segments/{SegmentDefinitionName}/snapshots`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSegmentSnapshotResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.CreateSegmentSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateSegmentSnapshotRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `segmentDefinitionName` | `path` | `SegmentDefinitionName` | `string` | yes |
| `body` | `body` | — | `DomainsSegmentsSnapshotsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsSegmentsSnapshotsRequest` | `domainsSegmentsSnapshotsRequestSchema` | `src/models/domains-segments-snapshots-request.ts` |
| `CreateSegmentSnapshotResponse` | `createSegmentSnapshotResponseSchema` | `src/models/create-segment-snapshot-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createVocabulary

- **Signature**: `createVocabulary(request: Operations.CreateVocabularyRequest, options?: RequestOptions): ApiPromise<CreateVocabularyResponse, Operations.CreateVocabularyError>`
- **Wire**: `POST /vocabulary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateVocabularyResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.CreateVocabularyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateVocabularyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `VocabularyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VocabularyRequest` | `vocabularyRequestSchema` | `src/models/vocabulary-request.ts` |
| `CreateVocabularyResponse` | `createVocabularyResponseSchema` | `src/models/create-vocabulary-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deactivateEvaluationForm

- **Signature**: `deactivateEvaluationForm(request: Operations.DeactivateEvaluationFormRequest, options?: RequestOptions): ApiPromise<DeactivateEvaluationFormResponse, Operations.DeactivateEvaluationFormError>`
- **Wire**: `POST /evaluation-forms/{InstanceId}/{EvaluationFormId}/deactivate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeactivateEvaluationFormResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DeactivateEvaluationFormError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeactivateEvaluationFormRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationFormId` | `path` | `EvaluationFormId` | `string` | yes |
| `body` | `body` | — | `EvaluationFormsDeactivateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluationFormsDeactivateRequest` | `evaluationFormsDeactivateRequestSchema` | `src/models/evaluation-forms-deactivate-request.ts` |
| `DeactivateEvaluationFormResponse` | `deactivateEvaluationFormResponseSchema` | `src/models/deactivate-evaluation-form-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteCampaignChannelSubtypeConfig

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCampaignChannelSubtypeConfig(request: Operations.DeleteCampaignChannelSubtypeConfigRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteCampaignChannelSubtypeConfigError>`
- **Wire**: `DELETE /v2/campaigns/{id}/channel-subtype-config`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DeleteCampaignChannelSubtypeConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteCampaignChannelSubtypeConfigRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `channelSubtype` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### deleteCampaignCommunicationTime

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCampaignCommunicationTime(request: Operations.DeleteCampaignCommunicationTimeRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteCampaignCommunicationTimeError>`
- **Wire**: `DELETE /v2/campaigns/{id}/communication-time`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DeleteCampaignCommunicationTimeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteCampaignCommunicationTimeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `config` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### deleteCampaignEntryLimits

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCampaignEntryLimits(request: Operations.DeleteCampaignEntryLimitsRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteCampaignEntryLimitsError>`
- **Wire**: `DELETE /v2/campaigns/{id}/entry-limits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DeleteCampaignEntryLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteCampaignEntryLimitsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### deletePushNotificationRegistration

- **Signature**: `deletePushNotificationRegistration(request: Operations.DeletePushNotificationRegistrationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeletePushNotificationRegistrationError>`
- **Wire**: `DELETE /push-notification/{InstanceId}/registrations/{RegistrationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DeletePushNotificationRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeletePushNotificationRegistrationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `registrationId` | `path` | `RegistrationId` | `string` | yes |
| `contactId` | `query` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteSession

- **Signature**: `deleteSession(request: Operations.DeleteSessionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteSessionError>`
- **Wire**: `DELETE /auth/sessions/{InstanceId}/{SessionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DeleteSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteSessionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `sessionId` | `path` | `SessionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteVocabulary

- **Signature**: `deleteVocabulary(request: Operations.DeleteVocabularyRequest, options?: RequestOptions): ApiPromise<DeleteVocabularyResponse, Operations.DeleteVocabularyError>`
- **Wire**: `POST /vocabulary-remove/{InstanceId}/{VocabularyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteVocabularyResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DeleteVocabularyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceInUseExceptionAmazonConnectServiceOperationsApi"` [409] `ResourceInUseExceptionAmazonConnectServiceOperationsApi` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteVocabularyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `vocabularyId` | `path` | `VocabularyId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteVocabularyResponse` | `deleteVocabularyResponseSchema` | `src/models/delete-vocabulary-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceInUseExceptionAmazonConnectServiceOperationsApi` | `resourceInUseExceptionAmazonConnectServiceOperationsApiSchema` | `src/models/resource-in-use-exception-amazon-connect-service-operations-api.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeAuthenticationProfile

- **Signature**: `describeAuthenticationProfile(request: Operations.DescribeAuthenticationProfileRequest, options?: RequestOptions): ApiPromise<DescribeAuthenticationProfileResponse, Operations.DescribeAuthenticationProfileError>`
- **Wire**: `GET /authentication-profiles/{InstanceId}/{AuthenticationProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAuthenticationProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DescribeAuthenticationProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeAuthenticationProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authenticationProfileId` | `path` | `AuthenticationProfileId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAuthenticationProfileResponse` | `describeAuthenticationProfileResponseSchema` | `src/models/describe-authentication-profile-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeUserHierarchyStructure

- **Signature**: `describeUserHierarchyStructure(request: Operations.DescribeUserHierarchyStructureRequest, options?: RequestOptions): ApiPromise<DescribeUserHierarchyStructureResponse, Operations.DescribeUserHierarchyStructureError>`
- **Wire**: `GET /user-hierarchy-structure/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeUserHierarchyStructureResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DescribeUserHierarchyStructureError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeUserHierarchyStructureRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeUserHierarchyStructureResponse` | `describeUserHierarchyStructureResponseSchema` | `src/models/describe-user-hierarchy-structure-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeVocabulary

- **Signature**: `describeVocabulary(request: Operations.DescribeVocabularyRequest, options?: RequestOptions): ApiPromise<DescribeVocabularyResponse, Operations.DescribeVocabularyError>`
- **Wire**: `GET /vocabulary/{InstanceId}/{VocabularyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeVocabularyResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DescribeVocabularyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeVocabularyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `vocabularyId` | `path` | `VocabularyId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeVocabularyResponse` | `describeVocabularyResponseSchema` | `src/models/describe-vocabulary-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### detectProfileObjectType

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `detectProfileObjectType(request: Operations.DetectProfileObjectTypeRequest, options?: RequestOptions): ApiPromise<DetectProfileObjectTypeResponse, Operations.DetectProfileObjectTypeError>`
- **Wire**: `POST /domains/{DomainName}/detect/object-types`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DetectProfileObjectTypeResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DetectProfileObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DetectProfileObjectTypeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsDetectObjectTypesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsDetectObjectTypesRequest` | `domainsDetectObjectTypesRequestSchema` | `src/models/domains-detect-object-types-request.ts` |
| `DetectProfileObjectTypeResponse` | `detectProfileObjectTypeResponseSchema` | `src/models/detect-profile-object-type-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateApprovedOrigin

- **Signature**: `disassociateApprovedOrigin(request: Operations.DisassociateApprovedOriginRequest, options?: RequestOptions): ApiPromise<string, Operations.DisassociateApprovedOriginError>`
- **Wire**: `DELETE /instance/{InstanceId}/approved-origin`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateApprovedOriginError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateApprovedOriginRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `origin` | `query` | — | `string` | yes |
| `clientToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateBot

- **Signature**: `disassociateBot(request: Operations.DisassociateBotRequest, options?: RequestOptions): ApiPromise<string, Operations.DisassociateBotError>`
- **Wire**: `POST /instance/{InstanceId}/bot`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateBotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateBotRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceBotRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceBotRequest` | `instanceBotRequestSchema` | `src/models/instance-bot-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateEmailAddressAlias

- **Signature**: `disassociateEmailAddressAlias(request: Operations.DisassociateEmailAddressAliasRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DisassociateEmailAddressAliasError>`
- **Wire**: `POST /email-addresses/{InstanceId}/{EmailAddressId}/disassociate-alias`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateEmailAddressAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateEmailAddressAliasRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `emailAddressId` | `path` | `EmailAddressId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `EmailAddressesDisassociateAliasRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EmailAddressesDisassociateAliasRequest` | `emailAddressesDisassociateAliasRequestSchema` | `src/models/email-addresses-disassociate-alias-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateHoursOfOperations

- **Signature**: `disassociateHoursOfOperations(request: Operations.DisassociateHoursOfOperationsRequest, options?: RequestOptions): ApiPromise<string, Operations.DisassociateHoursOfOperationsError>`
- **Wire**: `POST /hours-of-operations/{InstanceId}/{HoursOfOperationId}/disassociate-hours`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateHoursOfOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conditionalOperationFailedException"` [409] `ConditionalOperationFailedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateHoursOfOperationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |
| `body` | `body` | — | `HoursOfOperationsDisassociateHoursRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HoursOfOperationsDisassociateHoursRequest` | `hoursOfOperationsDisassociateHoursRequestSchema` | `src/models/hours-of-operations-disassociate-hours-request.ts` |
| `ConditionalOperationFailedException` | `conditionalOperationFailedExceptionSchema` | `src/models/conditional-operation-failed-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateLambdaFunction

- **Signature**: `disassociateLambdaFunction(request: Operations.DisassociateLambdaFunctionRequest, options?: RequestOptions): ApiPromise<string, Operations.DisassociateLambdaFunctionError>`
- **Wire**: `DELETE /instance/{InstanceId}/lambda-function`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateLambdaFunctionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateLambdaFunctionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `functionArn` | `query` | — | `string` | yes |
| `clientToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateLexBot

- **Signature**: `disassociateLexBot(request: Operations.DisassociateLexBotRequest, options?: RequestOptions): ApiPromise<string, Operations.DisassociateLexBotError>`
- **Wire**: `DELETE /instance/{InstanceId}/lex-bot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateLexBotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateLexBotRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `botName` | `query` | — | `string` | yes |
| `lexRegion` | `query` | — | `string` | yes |
| `clientToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateQueueEmailAddresses

- **Signature**: `disassociateQueueEmailAddresses(request: Operations.DisassociateQueueEmailAddressesRequest, options?: RequestOptions): ApiPromise<string, Operations.DisassociateQueueEmailAddressesError>`
- **Wire**: `POST /queues/{InstanceId}/{QueueId}/disassociate-email-addresses`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateQueueEmailAddressesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateQueueEmailAddressesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `body` | `body` | — | `QueuesDisassociateEmailAddressesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesDisassociateEmailAddressesRequest` | `queuesDisassociateEmailAddressesRequestSchema` | `src/models/queues-disassociate-email-addresses-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateQueueQuickConnects

- **Signature**: `disassociateQueueQuickConnects(request: Operations.DisassociateQueueQuickConnectsRequest, options?: RequestOptions): ApiPromise<string, Operations.DisassociateQueueQuickConnectsError>`
- **Wire**: `POST /queues/{InstanceId}/{QueueId}/disassociate-quick-connects`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateQueueQuickConnectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateQueueQuickConnectsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `body` | `body` | — | `QueuesDisassociateQuickConnectsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesDisassociateQuickConnectsRequest` | `queuesDisassociateQuickConnectsRequestSchema` | `src/models/queues-disassociate-quick-connects-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateRoutingProfileQueues

- **Signature**: `disassociateRoutingProfileQueues(request: Operations.DisassociateRoutingProfileQueuesRequest, options?: RequestOptions): ApiPromise<string, Operations.DisassociateRoutingProfileQueuesError>`
- **Wire**: `POST /routing-profiles/{InstanceId}/{RoutingProfileId}/disassociate-queues`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateRoutingProfileQueuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateRoutingProfileQueuesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `routingProfileId` | `path` | `RoutingProfileId` | `string` | yes |
| `body` | `body` | — | `RoutingProfilesDisassociateQueuesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingProfilesDisassociateQueuesRequest` | `routingProfilesDisassociateQueuesRequestSchema` | `src/models/routing-profiles-disassociate-queues-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateSecurityKey

- **Signature**: `disassociateSecurityKey(request: Operations.DisassociateSecurityKeyRequest, options?: RequestOptions): ApiPromise<string, Operations.DisassociateSecurityKeyError>`
- **Wire**: `DELETE /instance/{InstanceId}/security-key/{AssociationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateSecurityKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateSecurityKeyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `associationId` | `path` | `AssociationId` | `string` | yes |
| `clientToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateSecurityProfiles

- **Signature**: `disassociateSecurityProfiles(request: Operations.DisassociateSecurityProfilesRequestParams, options?: RequestOptions): ApiPromise<string, Operations.DisassociateSecurityProfilesError>`
- **Wire**: `POST /disassociate-security-profiles/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateSecurityProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conditionalOperationFailedException"` [409] `ConditionalOperationFailedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateSecurityProfilesRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `DisassociateSecurityProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateSecurityProfilesRequest` | `disassociateSecurityProfilesRequestSchema` | `src/models/disassociate-security-profiles-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConditionalOperationFailedException` | `conditionalOperationFailedExceptionSchema` | `src/models/conditional-operation-failed-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### disassociateUserProficiencies

- **Signature**: `disassociateUserProficiencies(request: Operations.DisassociateUserProficienciesRequest, options?: RequestOptions): ApiPromise<string, Operations.DisassociateUserProficienciesError>`
- **Wire**: `POST /users/{InstanceId}/{UserId}/disassociate-proficiencies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateUserProficienciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateUserProficienciesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `userId` | `path` | `UserId` | `string` | yes |
| `body` | `body` | — | `UsersDisassociateProficienciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersDisassociateProficienciesRequest` | `usersDisassociateProficienciesRequestSchema` | `src/models/users-disassociate-proficiencies-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateWorkspace

- **Signature**: `disassociateWorkspace(request: Operations.DisassociateWorkspaceRequest, options?: RequestOptions): ApiPromise<DisassociateWorkspaceResponse, Operations.DisassociateWorkspaceError>`
- **Wire**: `POST /workspaces/{InstanceId}/{WorkspaceId}/disassociate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateWorkspaceResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.DisassociateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateWorkspaceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `body` | `body` | — | `WorkspacesDisassociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesDisassociateRequest` | `workspacesDisassociateRequestSchema` | `src/models/workspaces-disassociate-request.ts` |
| `DisassociateWorkspaceResponse` | `disassociateWorkspaceResponseSchema` | `src/models/disassociate-workspace-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### evaluateSession

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `evaluateSession(request: Operations.EvaluateSessionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.EvaluateSessionError>`
- **Wire**: `POST /#EvaluateSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.EvaluateSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.EvaluateSessionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonConnectServiceOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonConnectServiceOperationsApi` | `xAmzTargetAmazonConnectServiceOperationsApiSchema` | `src/models/xamz-target-amazon-connect-service-operations-api.ts` |

### getCampaignState

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCampaignState(request: Operations.GetCampaignStateRequest, options?: RequestOptions): ApiPromise<GetCampaignStateResponse, Operations.GetCampaignStateError>`
- **Wire**: `GET /campaigns/{id}/state`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCampaignStateResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetCampaignStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCampaignStateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCampaignStateResponse` | `getCampaignStateResponseSchema` | `src/models/get-campaign-state-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### getCampaignState1

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCampaignState1(request: Operations.GetCampaignState1Request, options?: RequestOptions): ApiPromise<GetCampaignStateResponse, Operations.GetCampaignState1Error>`
- **Wire**: `GET /v2/campaigns/{id}/state`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCampaignStateResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetCampaignState1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCampaignState1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCampaignStateResponse` | `getCampaignStateResponseSchema` | `src/models/get-campaign-state-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### getCampaignStateBatch

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCampaignStateBatch(request?: Operations.GetCampaignStateBatchRequest, options?: RequestOptions): ApiPromise<GetCampaignStateBatchResponse, Operations.GetCampaignStateBatchError>`
- **Wire**: `POST /campaigns-state`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCampaignStateBatchResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetCampaignStateBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCampaignStateBatchRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CampaignsStateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignsStateRequest` | `campaignsStateRequestSchema` | `src/models/campaigns-state-request.ts` |
| `GetCampaignStateBatchResponse` | `getCampaignStateBatchResponseSchema` | `src/models/get-campaign-state-batch-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### getCampaignStateBatch1

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCampaignStateBatch1(request?: Operations.GetCampaignStateBatch1Request, options?: RequestOptions): ApiPromise<GetCampaignStateBatchResponse, Operations.GetCampaignStateBatch1Error>`
- **Wire**: `POST /v2/campaigns-state`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCampaignStateBatchResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetCampaignStateBatch1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCampaignStateBatch1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2CampaignsStateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsStateRequest` | `v2CampaignsStateRequestSchema` | `src/models/v2-campaigns-state-request.ts` |
| `GetCampaignStateBatchResponse` | `getCampaignStateBatchResponseSchema` | `src/models/get-campaign-state-batch-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### getCaseAuditEvents

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCaseAuditEvents(request: Operations.GetCaseAuditEventsRequest, options?: RequestOptions): ApiPromise<GetCaseAuditEventsResponse, Operations.GetCaseAuditEventsError>`
- **Wire**: `POST /domains/{domainId}/cases/{caseId}/audit-history`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCaseAuditEventsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetCaseAuditEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCaseAuditEventsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `caseId` | `path` | `string` | yes |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCasesAuditHistoryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCasesAuditHistoryRequest` | `domainsCasesAuditHistoryRequestSchema` | `src/models/domains-cases-audit-history-request.ts` |
| `GetCaseAuditEventsResponse` | `getCaseAuditEventsResponseSchema` | `src/models/get-case-audit-events-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCaseEventConfiguration

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCaseEventConfiguration(request: Operations.GetCaseEventConfigurationRequest, options?: RequestOptions): ApiPromise<GetCaseEventConfigurationResponse, Operations.GetCaseEventConfigurationError>`
- **Wire**: `POST /domains/{domainId}/case-event-configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCaseEventConfigurationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetCaseEventConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCaseEventConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCaseEventConfigurationResponse` | `getCaseEventConfigurationResponseSchema` | `src/models/get-case-event-configuration-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCrossRegionRouting

- **Signature**: `getCrossRegionRouting(request: Operations.GetCrossRegionRoutingRequest, options?: RequestOptions): ApiPromise<GetCrossRegionRoutingResponse, Operations.GetCrossRegionRoutingError>`
- **Wire**: `GET /cross-region-routing/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCrossRegionRoutingResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetCrossRegionRoutingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCrossRegionRoutingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCrossRegionRoutingResponse` | `getCrossRegionRoutingResponseSchema` | `src/models/get-cross-region-routing-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getEffectiveHoursOfOperations

- **Signature**: `getEffectiveHoursOfOperations(request: Operations.GetEffectiveHoursOfOperationsRequest, options?: RequestOptions): ApiPromise<GetEffectiveHoursOfOperationsResponse, Operations.GetEffectiveHoursOfOperationsError>`
- **Wire**: `GET /effective-hours-of-operations/{InstanceId}/{HoursOfOperationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEffectiveHoursOfOperationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetEffectiveHoursOfOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEffectiveHoursOfOperationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |
| `fromDate` | `query` | — | `string` | yes |
| `toDate` | `query` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEffectiveHoursOfOperationsResponse` | `getEffectiveHoursOfOperationsResponseSchema` | `src/models/get-effective-hours-of-operations-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getEvaluationFormValidation

- **Signature**: `getEvaluationFormValidation(request: Operations.GetEvaluationFormValidationRequest, options?: RequestOptions): ApiPromise<GetEvaluationFormValidationResponse, Operations.GetEvaluationFormValidationError>`
- **Wire**: `GET /evaluation-forms/{InstanceId}/{EvaluationFormId}/validation-results`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEvaluationFormValidationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetEvaluationFormValidationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEvaluationFormValidationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationFormId` | `path` | `EvaluationFormId` | `string` | yes |
| `version` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEvaluationFormValidationResponse` | `getEvaluationFormValidationResponseSchema` | `src/models/get-evaluation-form-validation-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getMatches

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMatches(request: Operations.GetMatchesRequest, options?: RequestOptions): ApiPromise<GetMatchesResponse, Operations.GetMatchesError>`
- **Wire**: `GET /domains/{DomainName}/matches`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMatchesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetMatchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMatchesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMatchesResponse` | `getMatchesResponseSchema` | `src/models/get-matches-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getMergeCasesStatus

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMergeCasesStatus(request: Operations.GetMergeCasesStatusRequest, options?: RequestOptions): ApiPromise<GetMergeCasesStatusResponse, Operations.GetMergeCasesStatusError>`
- **Wire**: `POST /domains/{domainId}/cases/{caseId}/merge-status`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMergeCasesStatusResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetMergeCasesStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMergeCasesStatusRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `caseId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMergeCasesStatusResponse` | `getMergeCasesStatusResponseSchema` | `src/models/get-merge-cases-status-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getObjectTypeAttributeStatistics

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getObjectTypeAttributeStatistics(request: Operations.GetObjectTypeAttributeStatisticsRequest, options?: RequestOptions): ApiPromise<GetObjectTypeAttributeStatisticsResponse, Operations.GetObjectTypeAttributeStatisticsError>`
- **Wire**: `POST /domains/{DomainName}/object-types/{ObjectTypeName}/attributes/{AttributeName}/statistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetObjectTypeAttributeStatisticsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetObjectTypeAttributeStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetObjectTypeAttributeStatisticsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `objectTypeName` | `path` | `ObjectTypeName` | `string` | yes |
| `attributeName` | `path` | `AttributeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetObjectTypeAttributeStatisticsResponse` | `getObjectTypeAttributeStatisticsResponseSchema` | `src/models/get-object-type-attribute-statistics-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getProfileHistoryRecord

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getProfileHistoryRecord(request: Operations.GetProfileHistoryRecordRequest, options?: RequestOptions): ApiPromise<GetProfileHistoryRecordResponse, Operations.GetProfileHistoryRecordError>`
- **Wire**: `GET /domains/{DomainName}/profiles/{ProfileId}/history-records/{Id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetProfileHistoryRecordResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetProfileHistoryRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetProfileHistoryRecordRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `profileId` | `path` | `ProfileId` | `string` | yes |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetProfileHistoryRecordResponse` | `getProfileHistoryRecordResponseSchema` | `src/models/get-profile-history-record-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getProfileRecommendations

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getProfileRecommendations(request: Operations.GetProfileRecommendationsRequest, options?: RequestOptions): ApiPromise<GetProfileRecommendationsResponse, Operations.GetProfileRecommendationsError>`
- **Wire**: `POST /domains/{DomainName}/profiles/{ProfileId}/recommendations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetProfileRecommendationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetProfileRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetProfileRecommendationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `profileId` | `path` | `ProfileId` | `string` | yes |
| `body` | `body` | — | `DomainsProfilesRecommendationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesRecommendationsRequest` | `domainsProfilesRecommendationsRequestSchema` | `src/models/domains-profiles-recommendations-request.ts` |
| `GetProfileRecommendationsResponse` | `getProfileRecommendationsResponseSchema` | `src/models/get-profile-recommendations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getPromptFile

- **Signature**: `getPromptFile(request: Operations.GetPromptFileRequest, options?: RequestOptions): ApiPromise<GetPromptFileResponse, Operations.GetPromptFileError>`
- **Wire**: `GET /prompts/{InstanceId}/{PromptId}/file`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPromptFileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetPromptFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPromptFileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `promptId` | `path` | `PromptId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPromptFileResponse` | `getPromptFileResponseSchema` | `src/models/get-prompt-file-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getSegmentEstimate

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSegmentEstimate(request: Operations.GetSegmentEstimateRequest, options?: RequestOptions): ApiPromise<GetSegmentEstimateResponse, Operations.GetSegmentEstimateError>`
- **Wire**: `GET /domains/{DomainName}/segment-estimates/{EstimateId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSegmentEstimateResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetSegmentEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSegmentEstimateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `estimateId` | `path` | `EstimateId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSegmentEstimateResponse` | `getSegmentEstimateResponseSchema` | `src/models/get-segment-estimate-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getSegmentMembership

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSegmentMembership(request: Operations.GetSegmentMembershipRequest, options?: RequestOptions): ApiPromise<GetSegmentMembershipResponse, Operations.GetSegmentMembershipError>`
- **Wire**: `POST /domains/{DomainName}/segments/{SegmentDefinitionName}/membership`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetSegmentMembershipResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetSegmentMembershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSegmentMembershipRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `segmentDefinitionName` | `path` | `SegmentDefinitionName` | `string` | yes |
| `body` | `body` | — | `DomainsSegmentsMembershipRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsSegmentsMembershipRequest` | `domainsSegmentsMembershipRequestSchema` | `src/models/domains-segments-membership-request.ts` |
| `GetSegmentMembershipResponse` | `getSegmentMembershipResponseSchema` | `src/models/get-segment-membership-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getSegmentSnapshot

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSegmentSnapshot(request: Operations.GetSegmentSnapshotRequest, options?: RequestOptions): ApiPromise<GetSegmentSnapshotResponse, Operations.GetSegmentSnapshotError>`
- **Wire**: `GET /domains/{DomainName}/segments/{SegmentDefinitionName}/snapshots/{SnapshotId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSegmentSnapshotResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetSegmentSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSegmentSnapshotRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `segmentDefinitionName` | `path` | `SegmentDefinitionName` | `string` | yes |
| `snapshotId` | `path` | `SnapshotId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSegmentSnapshotResponse` | `getSegmentSnapshotResponseSchema` | `src/models/get-segment-snapshot-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getSimilarProfiles

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSimilarProfiles(request: Operations.GetSimilarProfilesRequest, options?: RequestOptions): ApiPromise<GetSimilarProfilesResponse, Operations.GetSimilarProfilesError>`
- **Wire**: `POST /domains/{DomainName}/matches`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetSimilarProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetSimilarProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSimilarProfilesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |
| `body` | `body` | — | `DomainsMatchesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsMatchesRequest` | `domainsMatchesRequestSchema` | `src/models/domains-matches-request.ts` |
| `GetSimilarProfilesResponse` | `getSimilarProfilesResponseSchema` | `src/models/get-similar-profiles-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getTestCaseExecutionSummary

- **Signature**: `getTestCaseExecutionSummary(request: Operations.GetTestCaseExecutionSummaryRequest, options?: RequestOptions): ApiPromise<GetTestCaseExecutionSummaryResponse, Operations.GetTestCaseExecutionSummaryError>`
- **Wire**: `GET /test-cases/{InstanceId}/{TestCaseId}/{TestCaseExecutionId}/summary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTestCaseExecutionSummaryResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetTestCaseExecutionSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTestCaseExecutionSummaryRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `testCaseId` | `path` | `TestCaseId` | `string` | yes |
| `testCaseExecutionId` | `path` | `TestCaseExecutionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTestCaseExecutionSummaryResponse` | `getTestCaseExecutionSummaryResponseSchema` | `src/models/get-test-case-execution-summary-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getTrafficDistribution

- **Signature**: `getTrafficDistribution(request: Operations.GetTrafficDistributionRequest, options?: RequestOptions): ApiPromise<GetTrafficDistributionResponse, Operations.GetTrafficDistributionError>`
- **Wire**: `GET /traffic-distribution/{Id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTrafficDistributionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetTrafficDistributionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTrafficDistributionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTrafficDistributionResponse` | `getTrafficDistributionResponseSchema` | `src/models/get-traffic-distribution-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getUploadJobPath

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUploadJobPath(request: Operations.GetUploadJobPathRequest, options?: RequestOptions): ApiPromise<GetUploadJobPathResponse, Operations.GetUploadJobPathError>`
- **Wire**: `GET /domains/{DomainName}/upload-jobs/{JobId}/path`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetUploadJobPathResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetUploadJobPathError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetUploadJobPathRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `jobId` | `path` | `JobId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetUploadJobPathResponse` | `getUploadJobPathResponseSchema` | `src/models/get-upload-job-path-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getWorkflowSteps

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getWorkflowSteps(request: Operations.GetWorkflowStepsRequest, options?: RequestOptions): ApiPromise<GetWorkflowStepsResponse, Operations.GetWorkflowStepsError>`
- **Wire**: `GET /domains/{DomainName}/workflows/{WorkflowId}/steps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWorkflowStepsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.GetWorkflowStepsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetWorkflowStepsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `workflowId` | `path` | `WorkflowId` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWorkflowStepsResponse` | `getWorkflowStepsResponseSchema` | `src/models/get-workflow-steps-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAnalyticsDataLakeDataSets

- **Signature**: `listAnalyticsDataLakeDataSets(request: Operations.ListAnalyticsDataLakeDataSetsRequest, options?: RequestOptions): ApiPromise<ListAnalyticsDataLakeDataSetsResponse, Operations.ListAnalyticsDataLakeDataSetsError>`
- **Wire**: `GET /analytics-data/instance/{InstanceId}/datasets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAnalyticsDataLakeDataSetsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListAnalyticsDataLakeDataSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAnalyticsDataLakeDataSetsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAnalyticsDataLakeDataSetsResponse` | `listAnalyticsDataLakeDataSetsResponseSchema` | `src/models/list-analytics-data-lake-data-sets-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listApprovedOrigins

- **Signature**: `listApprovedOrigins(request: Operations.ListApprovedOriginsRequest, options?: RequestOptions): ApiPromise<ListApprovedOriginsResponse, Operations.ListApprovedOriginsError>`
- **Wire**: `GET /instance/{InstanceId}/approved-origins`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListApprovedOriginsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListApprovedOriginsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListApprovedOriginsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListApprovedOriginsResponse` | `listApprovedOriginsResponseSchema` | `src/models/list-approved-origins-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAuthenticationProfiles

- **Signature**: `listAuthenticationProfiles(request: Operations.ListAuthenticationProfilesRequest, options?: RequestOptions): ApiPromise<ListAuthenticationProfilesResponse, Operations.ListAuthenticationProfilesError>`
- **Wire**: `GET /authentication-profiles-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAuthenticationProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListAuthenticationProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAuthenticationProfilesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAuthenticationProfilesResponse` | `listAuthenticationProfilesResponseSchema` | `src/models/list-authentication-profiles-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listBots

- **Signature**: `listBots(request: Operations.ListBotsRequest, options?: RequestOptions): ApiPromise<ListBotsResponse, Operations.ListBotsError>`
- **Wire**: `GET /instance/{InstanceId}/bots`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBotsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListBotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBotsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `lexVersion` | `query` | — | `LexVersion` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LexVersion` | `lexVersionSchema` | `src/models/lex-version.ts` |
| `ListBotsResponse` | `listBotsResponseSchema` | `src/models/list-bots-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listCampaigns

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCampaigns(request?: Operations.ListCampaignsRequest, options?: RequestOptions): ApiPromise<ListCampaignsResponse, Operations.ListCampaignsError>`
- **Wire**: `POST /campaigns-summary`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCampaignsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListCampaignsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCampaignsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CampaignsSummaryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignsSummaryRequest` | `campaignsSummaryRequestSchema` | `src/models/campaigns-summary-request.ts` |
| `ListCampaignsResponse` | `listCampaignsResponseSchema` | `src/models/list-campaigns-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### listCampaigns1

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCampaigns1(request?: Operations.ListCampaigns1Request, options?: RequestOptions): ApiPromise<ListCampaignsResponse, Operations.ListCampaigns1Error>`
- **Wire**: `POST /v2/campaigns-summary`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCampaignsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListCampaigns1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCampaigns1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V2CampaignsSummaryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsSummaryRequest` | `v2CampaignsSummaryRequestSchema` | `src/models/v2-campaigns-summary-request.ts` |
| `ListCampaignsResponse` | `listCampaignsResponseSchema` | `src/models/list-campaigns-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### listCaseRules

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCaseRules(request: Operations.ListCaseRulesRequest, options?: RequestOptions): ApiPromise<ListCaseRulesResponse, Operations.ListCaseRulesError>`
- **Wire**: `POST /domains/{domainId}/rules-list/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCaseRulesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListCaseRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCaseRulesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCaseRulesResponse` | `listCaseRulesResponseSchema` | `src/models/list-case-rules-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCasesForContact

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCasesForContact(request: Operations.ListCasesForContactRequest, options?: RequestOptions): ApiPromise<ListCasesForContactResponse, Operations.ListCasesForContactError>`
- **Wire**: `POST /domains/{domainId}/list-cases-for-contact`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCasesForContactResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListCasesForContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCasesForContactRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `DomainsListCasesForContactRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsListCasesForContactRequest` | `domainsListCasesForContactRequestSchema` | `src/models/domains-list-cases-for-contact-request.ts` |
| `ListCasesForContactResponse` | `listCasesForContactResponseSchema` | `src/models/list-cases-for-contact-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listChildHoursOfOperations

- **Signature**: `listChildHoursOfOperations(request: Operations.ListChildHoursOfOperationsRequest, options?: RequestOptions): ApiPromise<ListChildHoursOfOperationsResponse, Operations.ListChildHoursOfOperationsError>`
- **Wire**: `GET /hours-of-operations/{InstanceId}/{HoursOfOperationId}/hours`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListChildHoursOfOperationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListChildHoursOfOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListChildHoursOfOperationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `hoursOfOperationId` | `path` | `HoursOfOperationId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListChildHoursOfOperationsResponse` | `listChildHoursOfOperationsResponseSchema` | `src/models/list-child-hours-of-operations-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listContactFlowAliases

- **Signature**: `listContactFlowAliases(request: Operations.ListContactFlowAliasesRequest, options?: RequestOptions): ApiPromise<ListContactFlowAliasesResponse, Operations.ListContactFlowAliasesError>`
- **Wire**: `GET /contact-flows/{InstanceId}/{ContactFlowId}/aliases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListContactFlowAliasesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListContactFlowAliasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListContactFlowAliasesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowId` | `path` | `ContactFlowId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListContactFlowAliasesResponse` | `listContactFlowAliasesResponseSchema` | `src/models/list-contact-flow-aliases-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listContactFlowModuleAliases

- **Signature**: `listContactFlowModuleAliases(request: Operations.ListContactFlowModuleAliasesRequest, options?: RequestOptions): ApiPromise<ListContactFlowModuleAliasesResponse, Operations.ListContactFlowModuleAliasesError>`
- **Wire**: `GET /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/aliases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListContactFlowModuleAliasesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListContactFlowModuleAliasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListContactFlowModuleAliasesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactFlowModuleId` | `path` | `ContactFlowModuleId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListContactFlowModuleAliasesResponse` | `listContactFlowModuleAliasesResponseSchema` | `src/models/list-contact-flow-module-aliases-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listContactFlowModules

- **Signature**: `listContactFlowModules(request: Operations.ListContactFlowModulesRequest, options?: RequestOptions): ApiPromise<ListContactFlowModulesResponse, Operations.ListContactFlowModulesError>`
- **Wire**: `GET /contact-flow-modules-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListContactFlowModulesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListContactFlowModulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListContactFlowModulesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `state` | `query` | — | `StateListContactFlowModules` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StateListContactFlowModules` | `stateListContactFlowModulesSchema` | `src/models/state-list-contact-flow-modules.ts` |
| `ListContactFlowModulesResponse` | `listContactFlowModulesResponseSchema` | `src/models/list-contact-flow-modules-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDefaultVocabularies

- **Signature**: `listDefaultVocabularies(request: Operations.ListDefaultVocabulariesRequest, options?: RequestOptions): ApiPromise<ListDefaultVocabulariesResponse, Operations.ListDefaultVocabulariesError>`
- **Wire**: `POST /default-vocabulary-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDefaultVocabulariesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListDefaultVocabulariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDefaultVocabulariesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `DefaultVocabularySummaryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DefaultVocabularySummaryRequest` | `defaultVocabularySummaryRequestSchema` | `src/models/default-vocabulary-summary-request.ts` |
| `ListDefaultVocabulariesResponse` | `listDefaultVocabulariesResponseSchema` | `src/models/list-default-vocabularies-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listEntitySecurityProfiles

- **Signature**: `listEntitySecurityProfiles(request: Operations.ListEntitySecurityProfilesRequest, options?: RequestOptions): ApiPromise<ListEntitySecurityProfilesResponse, Operations.ListEntitySecurityProfilesError>`
- **Wire**: `POST /entity-security-profiles-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListEntitySecurityProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListEntitySecurityProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEntitySecurityProfilesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `EntitySecurityProfilesSummaryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntitySecurityProfilesSummaryRequest` | `entitySecurityProfilesSummaryRequestSchema` | `src/models/entity-security-profiles-summary-request.ts` |
| `ListEntitySecurityProfilesResponse` | `listEntitySecurityProfilesResponseSchema` | `src/models/list-entity-security-profiles-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listEvaluationFormAiVersions

- **Signature**: `listEvaluationFormAiVersions(request: Operations.ListEvaluationFormAiVersionsRequest, options?: RequestOptions): ApiPromise<ListEvaluationFormAiVersionsResponse, Operations.ListEvaluationFormAiVersionsError>`
- **Wire**: `GET /instances/{InstanceId}/evaluation-form-ai-versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEvaluationFormAiVersionsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListEvaluationFormAiVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEvaluationFormAiVersionsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactInteractionType` | `query` | — | `ContactInteractionTypeListEvaluationFormAiVersions` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactInteractionTypeListEvaluationFormAiVersions` | `contactInteractionTypeListEvaluationFormAiVersionsSchema` | `src/models/contact-interaction-type-list-evaluation-form-ai-versions.ts` |
| `ListEvaluationFormAiVersionsResponse` | `listEvaluationFormAiVersionsResponseSchema` | `src/models/list-evaluation-form-ai-versions-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listFieldOptions

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFieldOptions(request: Operations.ListFieldOptionsRequest, options?: RequestOptions): ApiPromise<ListFieldOptionsResponse, Operations.ListFieldOptionsError>`
- **Wire**: `POST /domains/{domainId}/fields/{fieldId}/options-list`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFieldOptionsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListFieldOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFieldOptionsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `fieldId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `values` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFieldOptionsResponse` | `listFieldOptionsResponseSchema` | `src/models/list-field-options-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFields

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFields(request: Operations.ListFieldsRequest, options?: RequestOptions): ApiPromise<ListFieldsResponse, Operations.ListFieldsError>`
- **Wire**: `POST /domains/{domainId}/fields-list`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFieldsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListFieldsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFieldsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFieldsResponse` | `listFieldsResponseSchema` | `src/models/list-fields-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFlowAssociations

- **Signature**: `listFlowAssociations(request: Operations.ListFlowAssociationsRequest, options?: RequestOptions): ApiPromise<ListFlowAssociationsResponse, Operations.ListFlowAssociationsError>`
- **Wire**: `GET /flow-associations-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFlowAssociationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListFlowAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFlowAssociationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `resourceType` | `query` | `ResourceType` | `ResourceTypeListFlowAssociations` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeListFlowAssociations` | `resourceTypeListFlowAssociationsSchema` | `src/models/resource-type-list-flow-associations.ts` |
| `ListFlowAssociationsResponse` | `listFlowAssociationsResponseSchema` | `src/models/list-flow-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listInstanceStorageConfigs

- **Signature**: `listInstanceStorageConfigs(request: Operations.ListInstanceStorageConfigsRequest, options?: RequestOptions): ApiPromise<ListInstanceStorageConfigsResponse, Operations.ListInstanceStorageConfigsError>`
- **Wire**: `GET /instance/{InstanceId}/storage-configs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInstanceStorageConfigsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListInstanceStorageConfigsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListInstanceStorageConfigsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `resourceType` | `query` | — | `ResourceTypeListInstanceStorageConfigs` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTypeListInstanceStorageConfigs` | `resourceTypeListInstanceStorageConfigsSchema` | `src/models/resource-type-list-instance-storage-configs.ts` |
| `ListInstanceStorageConfigsResponse` | `listInstanceStorageConfigsResponseSchema` | `src/models/list-instance-storage-configs-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listLambdaFunctions

- **Signature**: `listLambdaFunctions(request: Operations.ListLambdaFunctionsRequest, options?: RequestOptions): ApiPromise<ListLambdaFunctionsResponse, Operations.ListLambdaFunctionsError>`
- **Wire**: `GET /instance/{InstanceId}/lambda-functions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListLambdaFunctionsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListLambdaFunctionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLambdaFunctionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLambdaFunctionsResponse` | `listLambdaFunctionsResponseSchema` | `src/models/list-lambda-functions-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listLayouts

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listLayouts(request: Operations.ListLayoutsRequest, options?: RequestOptions): ApiPromise<ListLayoutsResponse, Operations.ListLayoutsError>`
- **Wire**: `POST /domains/{domainId}/layouts-list`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLayoutsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListLayoutsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLayoutsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLayoutsResponse` | `listLayoutsResponseSchema` | `src/models/list-layouts-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listLexBots

- **Signature**: `listLexBots(request: Operations.ListLexBotsRequest, options?: RequestOptions): ApiPromise<ListLexBotsResponse, Operations.ListLexBotsError>`
- **Wire**: `GET /instance/{InstanceId}/lex-bots`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListLexBotsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListLexBotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLexBotsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLexBotsResponse` | `listLexBotsResponseSchema` | `src/models/list-lex-bots-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listPhoneNumbers

- **Signature**: `listPhoneNumbers(request: Operations.ListPhoneNumbersRequest, options?: RequestOptions): ApiPromise<ListPhoneNumbersResponse, Operations.ListPhoneNumbersError>`
- **Wire**: `GET /phone-numbers-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPhoneNumbersResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListPhoneNumbersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPhoneNumbersRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `phoneNumberTypes` | `query` | — | `PhoneNumberTypeListPhoneNumbers[]` | no |
| `phoneNumberCountryCodes` | `query` | — | `PhoneNumberCountryCodeListPhoneNumbers[]` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneNumberTypeListPhoneNumbers` | `phoneNumberTypeListPhoneNumbersSchema` | `src/models/phone-number-type-list-phone-numbers.ts` |
| `PhoneNumberCountryCodeListPhoneNumbers` | `phoneNumberCountryCodeListPhoneNumbersSchema` | `src/models/phone-number-country-code-list-phone-numbers.ts` |
| `ListPhoneNumbersResponse` | `listPhoneNumbersResponseSchema` | `src/models/list-phone-numbers-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listPrompts

- **Signature**: `listPrompts(request: Operations.ListPromptsRequest, options?: RequestOptions): ApiPromise<ListPromptsResponse, Operations.ListPromptsError>`
- **Wire**: `GET /prompts-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPromptsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListPromptsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPromptsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPromptsResponse` | `listPromptsResponseSchema` | `src/models/list-prompts-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listQueues

- **Signature**: `listQueues(request: Operations.ListQueuesRequest, options?: RequestOptions): ApiPromise<ListQueuesResponse, Operations.ListQueuesError>`
- **Wire**: `GET /queues-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListQueuesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListQueuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListQueuesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueTypes` | `query` | — | `QueueTypeListQueues[]` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueueTypeListQueues` | `queueTypeListQueuesSchema` | `src/models/queue-type-list-queues.ts` |
| `ListQueuesResponse` | `listQueuesResponseSchema` | `src/models/list-queues-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listRealtimeContactAnalysisSegments

- **Server**: `tertiaryAmazonConnectServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRealtimeContactAnalysisSegments(request?: Operations.ListRealtimeContactAnalysisSegmentsRequest, options?: RequestOptions): ApiPromise<ListRealtimeContactAnalysisSegmentsResponse, Operations.ListRealtimeContactAnalysisSegmentsError>`
- **Wire**: `POST /realtime-contact-analysis/analysis-segments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRealtimeContactAnalysisSegmentsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListRealtimeContactAnalysisSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactLensAccessDeniedException"` [403] `ContactLensAccessDeniedException` · `"contactLensInternalServiceException"` [500] `ContactLensInternalServiceException` · `"contactLensInvalidRequestException"` [400] `ContactLensInvalidRequestException` · `"contactLensResourceNotFoundException"` [404] `ContactLensResourceNotFoundException` · `"contactLensThrottlingException"` [429] `ContactLensThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRealtimeContactAnalysisSegmentsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RealtimeContactAnalysisAnalysisSegmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RealtimeContactAnalysisAnalysisSegmentsRequest` | `realtimeContactAnalysisAnalysisSegmentsRequestSchema` | `src/models/realtime-contact-analysis-analysis-segments-request.ts` |
| `ListRealtimeContactAnalysisSegmentsResponse` | `listRealtimeContactAnalysisSegmentsResponseSchema` | `src/models/list-realtime-contact-analysis-segments-response.ts` |
| `ContactLensAccessDeniedException` | `contactLensAccessDeniedExceptionSchema` | `src/models/contact-lens-access-denied-exception.ts` |
| `ContactLensInternalServiceException` | `contactLensInternalServiceExceptionSchema` | `src/models/contact-lens-internal-service-exception.ts` |
| `ContactLensInvalidRequestException` | `contactLensInvalidRequestExceptionSchema` | `src/models/contact-lens-invalid-request-exception.ts` |
| `ContactLensResourceNotFoundException` | `contactLensResourceNotFoundExceptionSchema` | `src/models/contact-lens-resource-not-found-exception.ts` |
| `ContactLensThrottlingException` | `contactLensThrottlingExceptionSchema` | `src/models/contact-lens-throttling-exception.ts` |

### listRecommenderRecipes

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRecommenderRecipes(request?: Operations.ListRecommenderRecipesRequest, options?: RequestOptions): ApiPromise<ListRecommenderRecipesResponse, Operations.ListRecommenderRecipesError>`
- **Wire**: `GET /recommender-recipes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRecommenderRecipesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListRecommenderRecipesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRecommenderRecipesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `max-results` | `number` | no |
| `nextToken` | `query` | `next-token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRecommenderRecipesResponse` | `listRecommenderRecipesResponseSchema` | `src/models/list-recommender-recipes-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listReplicationFindings

- **Signature**: `listReplicationFindings(request: Operations.ListReplicationFindingsRequest, options?: RequestOptions): ApiPromise<ListReplicationFindingsResponse, Operations.ListReplicationFindingsError>`
- **Wire**: `GET /replication-findings/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListReplicationFindingsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListReplicationFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListReplicationFindingsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `resourceType` | `query` | — | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListReplicationFindingsResponse` | `listReplicationFindingsResponseSchema` | `src/models/list-replication-findings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listRoutingProfileManualAssignmentQueues

- **Signature**: `listRoutingProfileManualAssignmentQueues(request: Operations.ListRoutingProfileManualAssignmentQueuesRequest, options?: RequestOptions): ApiPromise<ListRoutingProfileManualAssignmentQueuesResponse, Operations.ListRoutingProfileManualAssignmentQueuesError>`
- **Wire**: `GET /routing-profiles/{InstanceId}/{RoutingProfileId}/manual-assignment-queues`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRoutingProfileManualAssignmentQueuesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListRoutingProfileManualAssignmentQueuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRoutingProfileManualAssignmentQueuesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `routingProfileId` | `path` | `RoutingProfileId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRoutingProfileManualAssignmentQueuesResponse` | `listRoutingProfileManualAssignmentQueuesResponseSchema` | `src/models/list-routing-profile-manual-assignment-queues-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listRoutingProfiles

- **Signature**: `listRoutingProfiles(request: Operations.ListRoutingProfilesRequest, options?: RequestOptions): ApiPromise<ListRoutingProfilesResponse, Operations.ListRoutingProfilesError>`
- **Wire**: `GET /routing-profiles-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRoutingProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListRoutingProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRoutingProfilesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRoutingProfilesResponse` | `listRoutingProfilesResponseSchema` | `src/models/list-routing-profiles-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSecurityKeys

- **Signature**: `listSecurityKeys(request: Operations.ListSecurityKeysRequest, options?: RequestOptions): ApiPromise<ListSecurityKeysResponse, Operations.ListSecurityKeysError>`
- **Wire**: `GET /instance/{InstanceId}/security-keys`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityKeysResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListSecurityKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSecurityKeysRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityKeysResponse` | `listSecurityKeysResponseSchema` | `src/models/list-security-keys-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSecurityProfileAiAgents

- **Signature**: `listSecurityProfileAiAgents(request: Operations.ListSecurityProfileAiAgentsRequest, options?: RequestOptions): ApiPromise<ListSecurityProfileAiAgentsResponse, Operations.ListSecurityProfileAiAgentsError>`
- **Wire**: `GET /security-profiles-ai-agents/{InstanceId}/{SecurityProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityProfileAiAgentsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListSecurityProfileAiAgentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSecurityProfileAiAgentsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileId` | `path` | `SecurityProfileId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityProfileAiAgentsResponse` | `listSecurityProfileAiAgentsResponseSchema` | `src/models/list-security-profile-ai-agents-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSecurityProfileApplications

- **Signature**: `listSecurityProfileApplications(request: Operations.ListSecurityProfileApplicationsRequest, options?: RequestOptions): ApiPromise<ListSecurityProfileApplicationsResponse, Operations.ListSecurityProfileApplicationsError>`
- **Wire**: `GET /security-profiles-applications/{InstanceId}/{SecurityProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityProfileApplicationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListSecurityProfileApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSecurityProfileApplicationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileId` | `path` | `SecurityProfileId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityProfileApplicationsResponse` | `listSecurityProfileApplicationsResponseSchema` | `src/models/list-security-profile-applications-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSecurityProfileFlowModules

- **Signature**: `listSecurityProfileFlowModules(request: Operations.ListSecurityProfileFlowModulesRequest, options?: RequestOptions): ApiPromise<ListSecurityProfileFlowModulesResponse, Operations.ListSecurityProfileFlowModulesError>`
- **Wire**: `GET /security-profiles-flow-modules/{InstanceId}/{SecurityProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityProfileFlowModulesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListSecurityProfileFlowModulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSecurityProfileFlowModulesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileId` | `path` | `SecurityProfileId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityProfileFlowModulesResponse` | `listSecurityProfileFlowModulesResponseSchema` | `src/models/list-security-profile-flow-modules-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSecurityProfilePermissions

- **Signature**: `listSecurityProfilePermissions(request: Operations.ListSecurityProfilePermissionsRequest, options?: RequestOptions): ApiPromise<ListSecurityProfilePermissionsResponse, Operations.ListSecurityProfilePermissionsError>`
- **Wire**: `GET /security-profiles-permissions/{InstanceId}/{SecurityProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityProfilePermissionsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListSecurityProfilePermissionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSecurityProfilePermissionsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileId` | `path` | `SecurityProfileId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityProfilePermissionsResponse` | `listSecurityProfilePermissionsResponseSchema` | `src/models/list-security-profile-permissions-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSecurityProfiles

- **Signature**: `listSecurityProfiles(request: Operations.ListSecurityProfilesRequest, options?: RequestOptions): ApiPromise<ListSecurityProfilesResponse, Operations.ListSecurityProfilesError>`
- **Wire**: `GET /security-profiles-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListSecurityProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSecurityProfilesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityProfilesResponse` | `listSecurityProfilesResponseSchema` | `src/models/list-security-profiles-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSegmentSubscriptionEvents

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSegmentSubscriptionEvents(request: Operations.ListSegmentSubscriptionEventsRequest, options?: RequestOptions): ApiPromise<ListSegmentSubscriptionEventsResponse, Operations.ListSegmentSubscriptionEventsError>`
- **Wire**: `GET /domains/{DomainName}/segment-definitions/{SegmentDefinitionName}/subscription-events`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSegmentSubscriptionEventsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListSegmentSubscriptionEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSegmentSubscriptionEventsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `segmentDefinitionName` | `path` | `SegmentDefinitionName` | `string` | yes |
| `maxResults` | `query` | `max-results` | `number` | no |
| `nextToken` | `query` | `next-token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSegmentSubscriptionEventsResponse` | `listSegmentSubscriptionEventsResponseSchema` | `src/models/list-segment-subscription-events-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listTemplates

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTemplates(request: Operations.ListTemplatesRequest, options?: RequestOptions): ApiPromise<ListTemplatesResponse, Operations.ListTemplatesError>`
- **Wire**: `POST /domains/{domainId}/templates-list`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListTemplatesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTemplatesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `status` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTemplatesResponse` | `listTemplatesResponseSchema` | `src/models/list-templates-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listTestCaseExecutionRecords

- **Signature**: `listTestCaseExecutionRecords(request: Operations.ListTestCaseExecutionRecordsRequest, options?: RequestOptions): ApiPromise<ListTestCaseExecutionRecordsResponse, Operations.ListTestCaseExecutionRecordsError>`
- **Wire**: `GET /test-cases/{InstanceId}/{TestCaseId}/{TestCaseExecutionId}/records`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTestCaseExecutionRecordsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListTestCaseExecutionRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTestCaseExecutionRecordsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `testCaseId` | `path` | `TestCaseId` | `string` | yes |
| `testCaseExecutionId` | `path` | `TestCaseExecutionId` | `string` | yes |
| `status` | `query` | — | `StatusInitiated` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusInitiated` | `statusInitiatedSchema` | `src/models/status-initiated.ts` |
| `ListTestCaseExecutionRecordsResponse` | `listTestCaseExecutionRecordsResponseSchema` | `src/models/list-test-case-execution-records-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listTestCaseExecutions

- **Signature**: `listTestCaseExecutions(request: Operations.ListTestCaseExecutionsRequest, options?: RequestOptions): ApiPromise<ListTestCaseExecutionsResponse, Operations.ListTestCaseExecutionsError>`
- **Wire**: `GET /test-case-executions/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTestCaseExecutionsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListTestCaseExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTestCaseExecutionsRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `testCaseId` | `query` | — | `string` | no |
| `testCaseName` | `query` | — | `string` | no |
| `startTime` | `query` | — | `number` | no |
| `endTime` | `query` | — | `number` | no |
| `status` | `query` | — | `StatusInitiated` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusInitiated` | `statusInitiatedSchema` | `src/models/status-initiated.ts` |
| `ListTestCaseExecutionsResponse` | `listTestCaseExecutionsResponseSchema` | `src/models/list-test-case-executions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listTestCases

- **Signature**: `listTestCases(request: Operations.ListTestCasesRequest, options?: RequestOptions): ApiPromise<ListTestCasesResponse, Operations.ListTestCasesError>`
- **Wire**: `GET /test-cases-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTestCasesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListTestCasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTestCasesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTestCasesResponse` | `listTestCasesResponseSchema` | `src/models/list-test-cases-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listTrafficDistributionGroups

- **Signature**: `listTrafficDistributionGroups(request?: Operations.ListTrafficDistributionGroupsRequest, options?: RequestOptions): ApiPromise<ListTrafficDistributionGroupsResponse, Operations.ListTrafficDistributionGroupsError>`
- **Wire**: `GET /traffic-distribution-groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTrafficDistributionGroupsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListTrafficDistributionGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTrafficDistributionGroupsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `instanceId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTrafficDistributionGroupsResponse` | `listTrafficDistributionGroupsResponseSchema` | `src/models/list-traffic-distribution-groups-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listUserHierarchyGroups

- **Signature**: `listUserHierarchyGroups(request: Operations.ListUserHierarchyGroupsRequest, options?: RequestOptions): ApiPromise<ListUserHierarchyGroupsResponse, Operations.ListUserHierarchyGroupsError>`
- **Wire**: `GET /user-hierarchy-groups-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListUserHierarchyGroupsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListUserHierarchyGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListUserHierarchyGroupsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListUserHierarchyGroupsResponse` | `listUserHierarchyGroupsResponseSchema` | `src/models/list-user-hierarchy-groups-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listUserProficiencies

- **Signature**: `listUserProficiencies(request: Operations.ListUserProficienciesRequest, options?: RequestOptions): ApiPromise<ListUserProficienciesResponse, Operations.ListUserProficienciesError>`
- **Wire**: `GET /users/{InstanceId}/{UserId}/proficiencies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListUserProficienciesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListUserProficienciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListUserProficienciesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `userId` | `path` | `UserId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListUserProficienciesResponse` | `listUserProficienciesResponseSchema` | `src/models/list-user-proficiencies-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listUsers

- **Signature**: `listUsers(request: Operations.ListUsersRequest, options?: RequestOptions): ApiPromise<ListUsersResponse, Operations.ListUsersError>`
- **Wire**: `GET /users-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListUsersResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ListUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListUsersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListUsersResponse` | `listUsersResponseSchema` | `src/models/list-users-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### optOutSpeaker

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `optOutSpeaker(request: Operations.OptOutSpeakerRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.OptOutSpeakerError>`
- **Wire**: `POST /#OptOutSpeaker`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.OptOutSpeakerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.OptOutSpeakerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetOptOutSpeaker` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetOptOutSpeaker` | `xAmzTargetOptOutSpeakerSchema` | `src/models/xamz-target-opt-out-speaker.ts` |

### pauseCampaign

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `pauseCampaign(request: Operations.PauseCampaignRequest, options?: RequestOptions): ApiPromise<string, Operations.PauseCampaignError>`
- **Wire**: `POST /campaigns/{id}/pause`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.PauseCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PauseCampaignRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### pauseCampaign1

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `pauseCampaign1(request: Operations.PauseCampaign1Request, options?: RequestOptions): ApiPromise<string, Operations.PauseCampaign1Error>`
- **Wire**: `POST /v2/campaigns/{id}/pause`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.PauseCampaign1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PauseCampaign1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### putCaseEventConfiguration

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putCaseEventConfiguration(request: Operations.PutCaseEventConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.PutCaseEventConfigurationError>`
- **Wire**: `PUT /domains/{domainId}/case-event-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.PutCaseEventConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutCaseEventConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `GetCaseEventConfigurationResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCaseEventConfigurationResponse` | `getCaseEventConfigurationResponseSchema` | `src/models/get-case-event-configuration-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putDialRequestBatch

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putDialRequestBatch(request: Operations.PutDialRequestBatchRequest, options?: RequestOptions): ApiPromise<PutDialRequestBatchResponse, Operations.PutDialRequestBatchError>`
- **Wire**: `PUT /campaigns/{id}/dial-requests`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutDialRequestBatchResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.PutDialRequestBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutDialRequestBatchRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `CampaignsDialRequestsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignsDialRequestsRequest` | `campaignsDialRequestsRequestSchema` | `src/models/campaigns-dial-requests-request.ts` |
| `PutDialRequestBatchResponse` | `putDialRequestBatchResponseSchema` | `src/models/put-dial-request-batch-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### putOutboundRequestBatch

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putOutboundRequestBatch(request: Operations.PutOutboundRequestBatchRequest, options?: RequestOptions): ApiPromise<PutOutboundRequestBatchResponse, Operations.PutOutboundRequestBatchError>`
- **Wire**: `PUT /v2/campaigns/{id}/outbound-requests`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutOutboundRequestBatchResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.PutOutboundRequestBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutOutboundRequestBatchRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V2CampaignsOutboundRequestsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsOutboundRequestsRequest` | `v2CampaignsOutboundRequestsRequestSchema` | `src/models/v2-campaigns-outbound-requests-request.ts` |
| `PutOutboundRequestBatchResponse` | `putOutboundRequestBatchResponseSchema` | `src/models/put-outbound-request-batch-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### putProfileOutboundRequestBatch

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putProfileOutboundRequestBatch(request: Operations.PutProfileOutboundRequestBatchRequest, options?: RequestOptions): ApiPromise<PutProfileOutboundRequestBatchResponse, Operations.PutProfileOutboundRequestBatchError>`
- **Wire**: `PUT /v2/campaigns/{id}/profile-outbound-requests`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutProfileOutboundRequestBatchResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.PutProfileOutboundRequestBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutProfileOutboundRequestBatchRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V2CampaignsProfileOutboundRequestsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsProfileOutboundRequestsRequest` | `v2CampaignsProfileOutboundRequestsRequestSchema` | `src/models/v2-campaigns-profile-outbound-requests-request.ts` |
| `PutProfileOutboundRequestBatchResponse` | `putProfileOutboundRequestBatchResponseSchema` | `src/models/put-profile-outbound-request-batch-response.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### replicateInstance

- **Signature**: `replicateInstance(request: Operations.ReplicateInstanceRequest, options?: RequestOptions): ApiPromise<ReplicateInstanceResponse, Operations.ReplicateInstanceError>`
- **Wire**: `POST /instance/{InstanceId}/replicate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReplicateInstanceResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ReplicateInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ReplicateInstanceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceReplicateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceReplicateRequest` | `instanceReplicateRequestSchema` | `src/models/instance-replicate-request.ts` |
| `ReplicateInstanceResponse` | `replicateInstanceResponseSchema` | `src/models/replicate-instance-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### resumeCampaign

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `resumeCampaign(request: Operations.ResumeCampaignRequest, options?: RequestOptions): ApiPromise<string, Operations.ResumeCampaignError>`
- **Wire**: `POST /campaigns/{id}/resume`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ResumeCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResumeCampaignRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### resumeCampaign1

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `resumeCampaign1(request: Operations.ResumeCampaign1Request, options?: RequestOptions): ApiPromise<string, Operations.ResumeCampaign1Error>`
- **Wire**: `POST /v2/campaigns/{id}/resume`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.ResumeCampaign1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResumeCampaign1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### searchAgentStatuses

- **Signature**: `searchAgentStatuses(request?: Operations.SearchAgentStatusesRequestParams, options?: RequestOptions): ApiPromise<SearchAgentStatusesResponse, Operations.SearchAgentStatusesError>`
- **Wire**: `POST /search-agent-statuses`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchAgentStatusesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchAgentStatusesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchAgentStatusesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchAgentStatusesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchAgentStatusesRequest` | `searchAgentStatusesRequestSchema` | `src/models/search-agent-statuses-request.ts` |
| `SearchAgentStatusesResponse` | `searchAgentStatusesResponseSchema` | `src/models/search-agent-statuses-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchAllRelatedItems

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchAllRelatedItems(request: Operations.SearchAllRelatedItemsRequest, options?: RequestOptions): ApiPromise<SearchAllRelatedItemsResponse, Operations.SearchAllRelatedItemsError>`
- **Wire**: `POST /domains/{domainId}/related-items-search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchAllRelatedItemsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchAllRelatedItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchAllRelatedItemsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `DomainsRelatedItemsSearchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsRelatedItemsSearchRequest` | `domainsRelatedItemsSearchRequestSchema` | `src/models/domains-related-items-search-request.ts` |
| `SearchAllRelatedItemsResponse` | `searchAllRelatedItemsResponseSchema` | `src/models/search-all-related-items-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### searchCases

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchCases(request: Operations.SearchCasesRequest, options?: RequestOptions): ApiPromise<SearchCasesResponse, Operations.SearchCasesError>`
- **Wire**: `POST /domains/{domainId}/cases-search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchCasesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchCasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchCasesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCasesSearchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCasesSearchRequest` | `domainsCasesSearchRequestSchema` | `src/models/domains-cases-search-request.ts` |
| `SearchCasesResponse` | `searchCasesResponseSchema` | `src/models/search-cases-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### searchContactEvaluations

- **Signature**: `searchContactEvaluations(request?: Operations.SearchContactEvaluationsRequestParams, options?: RequestOptions): ApiPromise<SearchContactEvaluationsResponse, Operations.SearchContactEvaluationsError>`
- **Wire**: `POST /search-contact-evaluations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchContactEvaluationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchContactEvaluationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchContactEvaluationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchContactEvaluationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchContactEvaluationsRequest` | `searchContactEvaluationsRequestSchema` | `src/models/search-contact-evaluations-request.ts` |
| `SearchContactEvaluationsResponse` | `searchContactEvaluationsResponseSchema` | `src/models/search-contact-evaluations-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchContactFlowModules

- **Signature**: `searchContactFlowModules(request?: Operations.SearchContactFlowModulesRequestParams, options?: RequestOptions): ApiPromise<SearchContactFlowModulesResponse, Operations.SearchContactFlowModulesError>`
- **Wire**: `POST /search-contact-flow-modules`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchContactFlowModulesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchContactFlowModulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchContactFlowModulesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchContactFlowModulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchContactFlowModulesRequest` | `searchContactFlowModulesRequestSchema` | `src/models/search-contact-flow-modules-request.ts` |
| `SearchContactFlowModulesResponse` | `searchContactFlowModulesResponseSchema` | `src/models/search-contact-flow-modules-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchContactFlows

- **Signature**: `searchContactFlows(request?: Operations.SearchContactFlowsRequestParams, options?: RequestOptions): ApiPromise<SearchContactFlowsResponse, Operations.SearchContactFlowsError>`
- **Wire**: `POST /search-contact-flows`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchContactFlowsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchContactFlowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchContactFlowsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchContactFlowsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchContactFlowsRequest` | `searchContactFlowsRequestSchema` | `src/models/search-contact-flows-request.ts` |
| `SearchContactFlowsResponse` | `searchContactFlowsResponseSchema` | `src/models/search-contact-flows-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchDataTables

- **Signature**: `searchDataTables(request?: Operations.SearchDataTablesRequestParams, options?: RequestOptions): ApiPromise<SearchDataTablesResponse, Operations.SearchDataTablesError>`
- **Wire**: `POST /search-data-tables`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchDataTablesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchDataTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchDataTablesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchDataTablesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchDataTablesRequest` | `searchDataTablesRequestSchema` | `src/models/search-data-tables-request.ts` |
| `SearchDataTablesResponse` | `searchDataTablesResponseSchema` | `src/models/search-data-tables-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchEmailAddresses

- **Signature**: `searchEmailAddresses(request?: Operations.SearchEmailAddressesRequestParams, options?: RequestOptions): ApiPromise<SearchEmailAddressesResponse, Operations.SearchEmailAddressesError>`
- **Wire**: `POST /search-email-addresses`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchEmailAddressesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchEmailAddressesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchEmailAddressesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchEmailAddressesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchEmailAddressesRequest` | `searchEmailAddressesRequestSchema` | `src/models/search-email-addresses-request.ts` |
| `SearchEmailAddressesResponse` | `searchEmailAddressesResponseSchema` | `src/models/search-email-addresses-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchEvaluationForms

- **Signature**: `searchEvaluationForms(request?: Operations.SearchEvaluationFormsRequestParams, options?: RequestOptions): ApiPromise<SearchEvaluationFormsResponse, Operations.SearchEvaluationFormsError>`
- **Wire**: `POST /search-evaluation-forms`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchEvaluationFormsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchEvaluationFormsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchEvaluationFormsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchEvaluationFormsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchEvaluationFormsRequest` | `searchEvaluationFormsRequestSchema` | `src/models/search-evaluation-forms-request.ts` |
| `SearchEvaluationFormsResponse` | `searchEvaluationFormsResponseSchema` | `src/models/search-evaluation-forms-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchHoursOfOperationOverrides

- **Signature**: `searchHoursOfOperationOverrides(request?: Operations.SearchHoursOfOperationOverridesRequestParams, options?: RequestOptions): ApiPromise<SearchHoursOfOperationOverridesResponse, Operations.SearchHoursOfOperationOverridesError>`
- **Wire**: `POST /search-hours-of-operation-overrides`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchHoursOfOperationOverridesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchHoursOfOperationOverridesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchHoursOfOperationOverridesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchHoursOfOperationOverridesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchHoursOfOperationOverridesRequest` | `searchHoursOfOperationOverridesRequestSchema` | `src/models/search-hours-of-operation-overrides-request.ts` |
| `SearchHoursOfOperationOverridesResponse` | `searchHoursOfOperationOverridesResponseSchema` | `src/models/search-hours-of-operation-overrides-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchHoursOfOperations

- **Signature**: `searchHoursOfOperations(request?: Operations.SearchHoursOfOperationsRequestParams, options?: RequestOptions): ApiPromise<SearchHoursOfOperationsResponse, Operations.SearchHoursOfOperationsError>`
- **Wire**: `POST /search-hours-of-operations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchHoursOfOperationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchHoursOfOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchHoursOfOperationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchHoursOfOperationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchHoursOfOperationsRequest` | `searchHoursOfOperationsRequestSchema` | `src/models/search-hours-of-operations-request.ts` |
| `SearchHoursOfOperationsResponse` | `searchHoursOfOperationsResponseSchema` | `src/models/search-hours-of-operations-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchMetrics

- **Signature**: `searchMetrics(request?: Operations.SearchMetricsRequestParams, options?: RequestOptions): ApiPromise<SearchMetricsResponse, Operations.SearchMetricsError>`
- **Wire**: `POST /search-metrics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchMetricsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchMetricsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchMetricsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchMetricsRequest` | `searchMetricsRequestSchema` | `src/models/search-metrics-request.ts` |
| `SearchMetricsResponse` | `searchMetricsResponseSchema` | `src/models/search-metrics-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchNotifications

- **Signature**: `searchNotifications(request?: Operations.SearchNotificationsRequestParams, options?: RequestOptions): ApiPromise<SearchNotificationsResponse, Operations.SearchNotificationsError>`
- **Wire**: `POST /search-notifications`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchNotificationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchNotificationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchNotificationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchNotificationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchNotificationsRequest` | `searchNotificationsRequestSchema` | `src/models/search-notifications-request.ts` |
| `SearchNotificationsResponse` | `searchNotificationsResponseSchema` | `src/models/search-notifications-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchPredefinedAttributes

- **Signature**: `searchPredefinedAttributes(request?: Operations.SearchPredefinedAttributesRequestParams, options?: RequestOptions): ApiPromise<SearchPredefinedAttributesResponse, Operations.SearchPredefinedAttributesError>`
- **Wire**: `POST /search-predefined-attributes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchPredefinedAttributesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchPredefinedAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchPredefinedAttributesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchPredefinedAttributesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchPredefinedAttributesRequest` | `searchPredefinedAttributesRequestSchema` | `src/models/search-predefined-attributes-request.ts` |
| `SearchPredefinedAttributesResponse` | `searchPredefinedAttributesResponseSchema` | `src/models/search-predefined-attributes-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchPrompts

- **Signature**: `searchPrompts(request?: Operations.SearchPromptsRequestParams, options?: RequestOptions): ApiPromise<SearchPromptsResponse, Operations.SearchPromptsError>`
- **Wire**: `POST /search-prompts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchPromptsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchPromptsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchPromptsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchPromptsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchPromptsRequest` | `searchPromptsRequestSchema` | `src/models/search-prompts-request.ts` |
| `SearchPromptsResponse` | `searchPromptsResponseSchema` | `src/models/search-prompts-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchQueues

- **Signature**: `searchQueues(request?: Operations.SearchQueuesRequestParams, options?: RequestOptions): ApiPromise<SearchQueuesResponse, Operations.SearchQueuesError>`
- **Wire**: `POST /search-queues`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchQueuesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchQueuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchQueuesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchQueuesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchQueuesRequest` | `searchQueuesRequestSchema` | `src/models/search-queues-request.ts` |
| `SearchQueuesResponse` | `searchQueuesResponseSchema` | `src/models/search-queues-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchQuickConnects

- **Signature**: `searchQuickConnects(request?: Operations.SearchQuickConnectsRequestParams, options?: RequestOptions): ApiPromise<SearchQuickConnectsResponse, Operations.SearchQuickConnectsError>`
- **Wire**: `POST /search-quick-connects`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchQuickConnectsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchQuickConnectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchQuickConnectsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchQuickConnectsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchQuickConnectsRequest` | `searchQuickConnectsRequestSchema` | `src/models/search-quick-connects-request.ts` |
| `SearchQuickConnectsResponse` | `searchQuickConnectsResponseSchema` | `src/models/search-quick-connects-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchRecommendations

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchRecommendations(request: Operations.SearchRecommendationsRequest, options?: RequestOptions): ApiPromise<SearchRecommendationsResponse, Operations.SearchRecommendationsError>`
- **Wire**: `POST /domains/{DomainName}/recommendations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchRecommendationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchRecommendationsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsRecommendationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsRecommendationsRequest` | `domainsRecommendationsRequestSchema` | `src/models/domains-recommendations-request.ts` |
| `SearchRecommendationsResponse` | `searchRecommendationsResponseSchema` | `src/models/search-recommendations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchRelatedItems

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchRelatedItems(request: Operations.SearchRelatedItemsRequest, options?: RequestOptions): ApiPromise<SearchRelatedItemsResponse, Operations.SearchRelatedItemsError>`
- **Wire**: `POST /domains/{domainId}/cases/{caseId}/related-items-search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchRelatedItemsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchRelatedItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchRelatedItemsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `caseId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCasesRelatedItemsSearchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCasesRelatedItemsSearchRequest` | `domainsCasesRelatedItemsSearchRequestSchema` | `src/models/domains-cases-related-items-search-request.ts` |
| `SearchRelatedItemsResponse` | `searchRelatedItemsResponseSchema` | `src/models/search-related-items-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### searchResourceTags

- **Signature**: `searchResourceTags(request?: Operations.SearchResourceTagsRequestParams, options?: RequestOptions): ApiPromise<SearchResourceTagsResponse, Operations.SearchResourceTagsError>`
- **Wire**: `POST /search-resource-tags`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchResourceTagsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchResourceTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchResourceTagsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchResourceTagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchResourceTagsRequest` | `searchResourceTagsRequestSchema` | `src/models/search-resource-tags-request.ts` |
| `SearchResourceTagsResponse` | `searchResourceTagsResponseSchema` | `src/models/search-resource-tags-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchRoutingProfiles

- **Signature**: `searchRoutingProfiles(request?: Operations.SearchRoutingProfilesRequestParams, options?: RequestOptions): ApiPromise<SearchRoutingProfilesResponse, Operations.SearchRoutingProfilesError>`
- **Wire**: `POST /search-routing-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchRoutingProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchRoutingProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchRoutingProfilesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchRoutingProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchRoutingProfilesRequest` | `searchRoutingProfilesRequestSchema` | `src/models/search-routing-profiles-request.ts` |
| `SearchRoutingProfilesResponse` | `searchRoutingProfilesResponseSchema` | `src/models/search-routing-profiles-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchRules

- **Signature**: `searchRules(request?: Operations.SearchRulesRequestParams, options?: RequestOptions): ApiPromise<SearchRulesResponse, Operations.SearchRulesError>`
- **Wire**: `POST /search-rules`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchRulesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchRulesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchRulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchRulesRequest` | `searchRulesRequestSchema` | `src/models/search-rules-request.ts` |
| `SearchRulesResponse` | `searchRulesResponseSchema` | `src/models/search-rules-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchSecurityProfiles

- **Signature**: `searchSecurityProfiles(request?: Operations.SearchSecurityProfilesRequestParams, options?: RequestOptions): ApiPromise<SearchSecurityProfilesResponse, Operations.SearchSecurityProfilesError>`
- **Wire**: `POST /search-security-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchSecurityProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchSecurityProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchSecurityProfilesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchSecurityProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchSecurityProfilesRequest` | `searchSecurityProfilesRequestSchema` | `src/models/search-security-profiles-request.ts` |
| `SearchSecurityProfilesResponse` | `searchSecurityProfilesResponseSchema` | `src/models/search-security-profiles-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchTestCases

- **Signature**: `searchTestCases(request?: Operations.SearchTestCasesRequestParams, options?: RequestOptions): ApiPromise<SearchTestCasesResponse, Operations.SearchTestCasesError>`
- **Wire**: `POST /search-test-cases`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchTestCasesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchTestCasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchTestCasesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchTestCasesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchTestCasesRequest` | `searchTestCasesRequestSchema` | `src/models/search-test-cases-request.ts` |
| `SearchTestCasesResponse` | `searchTestCasesResponseSchema` | `src/models/search-test-cases-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchUserHierarchyGroups

- **Signature**: `searchUserHierarchyGroups(request?: Operations.SearchUserHierarchyGroupsRequestParams, options?: RequestOptions): ApiPromise<SearchUserHierarchyGroupsResponse, Operations.SearchUserHierarchyGroupsError>`
- **Wire**: `POST /search-user-hierarchy-groups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchUserHierarchyGroupsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchUserHierarchyGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchUserHierarchyGroupsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchUserHierarchyGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchUserHierarchyGroupsRequest` | `searchUserHierarchyGroupsRequestSchema` | `src/models/search-user-hierarchy-groups-request.ts` |
| `SearchUserHierarchyGroupsResponse` | `searchUserHierarchyGroupsResponseSchema` | `src/models/search-user-hierarchy-groups-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchUsers

- **Signature**: `searchUsers(request?: Operations.SearchUsersRequestParams, options?: RequestOptions): ApiPromise<SearchUsersResponse, Operations.SearchUsersError>`
- **Wire**: `POST /search-users`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchUsersResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchUsersRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchUsersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchUsersRequest` | `searchUsersRequestSchema` | `src/models/search-users-request.ts` |
| `SearchUsersResponse` | `searchUsersResponseSchema` | `src/models/search-users-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchViews

- **Signature**: `searchViews(request?: Operations.SearchViewsRequestParams, options?: RequestOptions): ApiPromise<SearchViewsResponse, Operations.SearchViewsError>`
- **Wire**: `POST /search-views`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchViewsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchViewsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchViewsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchViewsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchViewsRequest` | `searchViewsRequestSchema` | `src/models/search-views-request.ts` |
| `SearchViewsResponse` | `searchViewsResponseSchema` | `src/models/search-views-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchVocabularies

- **Signature**: `searchVocabularies(request: Operations.SearchVocabulariesRequest, options?: RequestOptions): ApiPromise<SearchVocabulariesResponse, Operations.SearchVocabulariesError>`
- **Wire**: `POST /vocabulary-summary/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchVocabulariesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchVocabulariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchVocabulariesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `VocabularySummaryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VocabularySummaryRequest` | `vocabularySummaryRequestSchema` | `src/models/vocabulary-summary-request.ts` |
| `SearchVocabulariesResponse` | `searchVocabulariesResponseSchema` | `src/models/search-vocabularies-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchWorkspaceAssociations

- **Signature**: `searchWorkspaceAssociations(request?: Operations.SearchWorkspaceAssociationsRequestParams, options?: RequestOptions): ApiPromise<SearchWorkspaceAssociationsResponse, Operations.SearchWorkspaceAssociationsError>`
- **Wire**: `POST /search-workspace-associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchWorkspaceAssociationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchWorkspaceAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchWorkspaceAssociationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchWorkspaceAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchWorkspaceAssociationsRequest` | `searchWorkspaceAssociationsRequestSchema` | `src/models/search-workspace-associations-request.ts` |
| `SearchWorkspaceAssociationsResponse` | `searchWorkspaceAssociationsResponseSchema` | `src/models/search-workspace-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchWorkspaces

- **Signature**: `searchWorkspaces(request?: Operations.SearchWorkspacesRequestParams, options?: RequestOptions): ApiPromise<SearchWorkspacesResponse, Operations.SearchWorkspacesError>`
- **Wire**: `POST /search-workspaces`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchWorkspacesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SearchWorkspacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchWorkspacesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchWorkspacesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchWorkspacesRequest` | `searchWorkspacesRequestSchema` | `src/models/search-workspaces-request.ts` |
| `SearchWorkspacesResponse` | `searchWorkspacesResponseSchema` | `src/models/search-workspaces-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### sendChatIntegrationEvent

- **Signature**: `sendChatIntegrationEvent(request?: Operations.SendChatIntegrationEventRequest, options?: RequestOptions): ApiPromise<SendChatIntegrationEventResponse, Operations.SendChatIntegrationEventError>`
- **Wire**: `POST /chat-integration-event`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendChatIntegrationEventResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SendChatIntegrationEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendChatIntegrationEventRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ChatIntegrationEventRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChatIntegrationEventRequest` | `chatIntegrationEventRequestSchema` | `src/models/chat-integration-event-request.ts` |
| `SendChatIntegrationEventResponse` | `sendChatIntegrationEventResponseSchema` | `src/models/send-chat-integration-event-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### sendOutboundEmail

- **Signature**: `sendOutboundEmail(request: Operations.SendOutboundEmailRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.SendOutboundEmailError>`
- **Wire**: `PUT /instance/{InstanceId}/outbound-email`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SendOutboundEmailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"idempotencyException"` [409] `IdempotencyException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendOutboundEmailRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceOutboundEmailRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceOutboundEmailRequest` | `instanceOutboundEmailRequestSchema` | `src/models/instance-outbound-email-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `IdempotencyException` | `idempotencyExceptionSchema` | `src/models/idempotency-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### sendOutboundWebNotification

- **Signature**: `sendOutboundWebNotification(request: Operations.SendOutboundWebNotificationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.SendOutboundWebNotificationError>`
- **Wire**: `POST /instance/{InstanceId}/outbound-web-notification`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SendOutboundWebNotificationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendOutboundWebNotificationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `InstanceOutboundWebNotificationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceOutboundWebNotificationRequest` | `instanceOutboundWebNotificationRequestSchema` | `src/models/instance-outbound-web-notification-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startEvaluationFormValidation

- **Signature**: `startEvaluationFormValidation(request: Operations.StartEvaluationFormValidationRequest, options?: RequestOptions): ApiPromise<StartEvaluationFormValidationResponse, Operations.StartEvaluationFormValidationError>`
- **Wire**: `POST /evaluation-forms/{InstanceId}/{EvaluationFormId}/validate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartEvaluationFormValidationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.StartEvaluationFormValidationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartEvaluationFormValidationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationFormId` | `path` | `EvaluationFormId` | `string` | yes |
| `body` | `body` | — | `EvaluationFormsValidateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluationFormsValidateRequest` | `evaluationFormsValidateRequestSchema` | `src/models/evaluation-forms-validate-request.ts` |
| `StartEvaluationFormValidationResponse` | `startEvaluationFormValidationResponseSchema` | `src/models/start-evaluation-form-validation-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startMergeCases

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startMergeCases(request: Operations.StartMergeCasesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StartMergeCasesError>`
- **Wire**: `POST /domains/{domainId}/cases/{caseId}/merge`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.StartMergeCasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesServiceQuotaExceededException"` [402] `CasesServiceQuotaExceededException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartMergeCasesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `caseId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCasesMergeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCasesMergeRequest` | `domainsCasesMergeRequestSchema` | `src/models/domains-cases-merge-request.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesServiceQuotaExceededException` | `casesServiceQuotaExceededExceptionSchema` | `src/models/cases-service-quota-exceeded-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startTestCaseExecution

- **Signature**: `startTestCaseExecution(request: Operations.StartTestCaseExecutionRequest, options?: RequestOptions): ApiPromise<StartTestCaseExecutionResponse, Operations.StartTestCaseExecutionError>`
- **Wire**: `PUT /test-cases/{InstanceId}/{TestCaseId}/start-execution`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartTestCaseExecutionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.StartTestCaseExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartTestCaseExecutionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `testCaseId` | `path` | `TestCaseId` | `string` | yes |
| `body` | `body` | — | `TestCasesStartExecutionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TestCasesStartExecutionRequest` | `testCasesStartExecutionRequestSchema` | `src/models/test-cases-start-execution-request.ts` |
| `StartTestCaseExecutionResponse` | `startTestCaseExecutionResponseSchema` | `src/models/start-test-case-execution-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### stopTestCaseExecution

- **Signature**: `stopTestCaseExecution(request: Operations.StopTestCaseExecutionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StopTestCaseExecutionError>`
- **Wire**: `POST /test-cases/{InstanceId}/{TestCaseId}/{TestCaseExecutionId}/stop-execution`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.StopTestCaseExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopTestCaseExecutionRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `testCaseExecutionId` | `path` | `TestCaseExecutionId` | `string` | yes |
| `testCaseId` | `path` | `TestCaseId` | `string` | yes |
| `body` | `body` | — | `TestCasesTestCaseExecutionIdStopExecutionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TestCasesTestCaseExecutionIdStopExecutionRequest` | `testCasesTestCaseExecutionIdStopExecutionRequestSchema` | `src/models/test-cases-test-case-execution-id-stop-execution-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### submitContactEvaluation

- **Signature**: `submitContactEvaluation(request: Operations.SubmitContactEvaluationRequest, options?: RequestOptions): ApiPromise<SubmitContactEvaluationResponse, Operations.SubmitContactEvaluationError>`
- **Wire**: `POST /contact-evaluations/{InstanceId}/{EvaluationId}/submit`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubmitContactEvaluationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.SubmitContactEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SubmitContactEvaluationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `evaluationId` | `path` | `EvaluationId` | `string` | yes |
| `body` | `body` | — | `ContactEvaluationsSubmitRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactEvaluationsSubmitRequest` | `contactEvaluationsSubmitRequestSchema` | `src/models/contact-evaluations-submit-request.ts` |
| `SubmitContactEvaluationResponse` | `submitContactEvaluationResponseSchema` | `src/models/submit-contact-evaluation-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateAuthenticationProfile

- **Signature**: `updateAuthenticationProfile(request: Operations.UpdateAuthenticationProfileRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateAuthenticationProfileError>`
- **Wire**: `POST /authentication-profiles/{InstanceId}/{AuthenticationProfileId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateAuthenticationProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateAuthenticationProfileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authenticationProfileId` | `path` | `AuthenticationProfileId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `AuthenticationProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthenticationProfilesRequest` | `authenticationProfilesRequestSchema` | `src/models/authentication-profiles-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateCampaignChannelSubtypeConfig

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCampaignChannelSubtypeConfig(request: Operations.UpdateCampaignChannelSubtypeConfigRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateCampaignChannelSubtypeConfigError>`
- **Wire**: `POST /v2/campaigns/{id}/channel-subtype-config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateCampaignChannelSubtypeConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCampaignChannelSubtypeConfigRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V2CampaignsChannelSubtypeConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsChannelSubtypeConfigRequest` | `v2CampaignsChannelSubtypeConfigRequestSchema` | `src/models/v2-campaigns-channel-subtype-config-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### updateCampaignCommunicationTime

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCampaignCommunicationTime(request: Operations.UpdateCampaignCommunicationTimeRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateCampaignCommunicationTimeError>`
- **Wire**: `POST /v2/campaigns/{id}/communication-time`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateCampaignCommunicationTimeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCampaignCommunicationTimeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V2CampaignsCommunicationTimeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsCommunicationTimeRequest` | `v2CampaignsCommunicationTimeRequestSchema` | `src/models/v2-campaigns-communication-time-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### updateCampaignDialerConfig

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCampaignDialerConfig(request: Operations.UpdateCampaignDialerConfigRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateCampaignDialerConfigError>`
- **Wire**: `POST /campaigns/{id}/dialer-config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateCampaignDialerConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCampaignDialerConfigRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `CampaignsDialerConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignsDialerConfigRequest` | `campaignsDialerConfigRequestSchema` | `src/models/campaigns-dialer-config-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### updateCampaignEntryLimits

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCampaignEntryLimits(request: Operations.UpdateCampaignEntryLimitsRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateCampaignEntryLimitsError>`
- **Wire**: `POST /v2/campaigns/{id}/entry-limits`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateCampaignEntryLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCampaignEntryLimitsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V2CampaignsEntryLimitsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsEntryLimitsRequest` | `v2CampaignsEntryLimitsRequestSchema` | `src/models/v2-campaigns-entry-limits-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### updateCampaignFlowAssociation

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCampaignFlowAssociation(request: Operations.UpdateCampaignFlowAssociationRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateCampaignFlowAssociationError>`
- **Wire**: `POST /v2/campaigns/{id}/flow`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateCampaignFlowAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCampaignFlowAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V2CampaignsFlowRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsFlowRequest` | `v2CampaignsFlowRequestSchema` | `src/models/v2-campaigns-flow-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### updateCampaignOutboundCallConfig

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCampaignOutboundCallConfig(request: Operations.UpdateCampaignOutboundCallConfigRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateCampaignOutboundCallConfigError>`
- **Wire**: `POST /campaigns/{id}/outbound-call-config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateCampaignOutboundCallConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsThrottlingException"` [429] `ConnectCampaignsThrottlingException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCampaignOutboundCallConfigRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `CampaignsOutboundCallConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignsOutboundCallConfigRequest` | `campaignsOutboundCallConfigRequestSchema` | `src/models/campaigns-outbound-call-config-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsThrottlingException` | `connectCampaignsThrottlingExceptionSchema` | `src/models/connect-campaigns-throttling-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### updateCampaignSchedule

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCampaignSchedule(request: Operations.UpdateCampaignScheduleRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateCampaignScheduleError>`
- **Wire**: `POST /v2/campaigns/{id}/schedule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateCampaignScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCampaignScheduleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V2CampaignsScheduleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsScheduleRequest` | `v2CampaignsScheduleRequestSchema` | `src/models/v2-campaigns-schedule-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### updateCampaignSource

- **Server**: `defaultAmazonConnectServiceCampaignsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCampaignSource(request: Operations.UpdateCampaignSourceRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateCampaignSourceError>`
- **Wire**: `POST /v2/campaigns/{id}/source`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateCampaignSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectCampaignsAccessDeniedException"` [403] `ConnectCampaignsAccessDeniedException` · `"connectCampaignsConflictException"` [409] `ConnectCampaignsConflictException` · `"connectCampaignsInternalServerException"` [500] `ConnectCampaignsInternalServerException` · `"connectCampaignsResourceNotFoundException"` [404] `ConnectCampaignsResourceNotFoundException` · `"connectCampaignsValidationException"` [400] `ConnectCampaignsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCampaignSourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V2CampaignsSourceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CampaignsSourceRequest` | `v2CampaignsSourceRequestSchema` | `src/models/v2-campaigns-source-request.ts` |
| `ConnectCampaignsAccessDeniedException` | `connectCampaignsAccessDeniedExceptionSchema` | `src/models/connect-campaigns-access-denied-exception.ts` |
| `ConnectCampaignsConflictException` | `connectCampaignsConflictExceptionSchema` | `src/models/connect-campaigns-conflict-exception.ts` |
| `ConnectCampaignsInternalServerException` | `connectCampaignsInternalServerExceptionSchema` | `src/models/connect-campaigns-internal-server-exception.ts` |
| `ConnectCampaignsResourceNotFoundException` | `connectCampaignsResourceNotFoundExceptionSchema` | `src/models/connect-campaigns-resource-not-found-exception.ts` |
| `ConnectCampaignsValidationException` | `connectCampaignsValidationExceptionSchema` | `src/models/connect-campaigns-validation-exception.ts` |

### updateContactRoutingData

- **Signature**: `updateContactRoutingData(request: Operations.UpdateContactRoutingDataRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateContactRoutingDataError>`
- **Wire**: `POST /contacts/{InstanceId}/{ContactId}/routing-data`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateContactRoutingDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidActiveRegionException"` [400] `InvalidActiveRegionException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateContactRoutingDataRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `path` | `ContactId` | `string` | yes |
| `body` | `body` | — | `ContactsRoutingDataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsRoutingDataRequest` | `contactsRoutingDataRequestSchema` | `src/models/contacts-routing-data-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidActiveRegionException` | `invalidActiveRegionExceptionSchema` | `src/models/invalid-active-region-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateCrossRegionRouting

- **Signature**: `updateCrossRegionRouting(request: Operations.UpdateCrossRegionRoutingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateCrossRegionRoutingError>`
- **Wire**: `PUT /cross-region-routing/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateCrossRegionRoutingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCrossRegionRoutingRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `CrossRegionRoutingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrossRegionRoutingRequest` | `crossRegionRoutingRequestSchema` | `src/models/cross-region-routing-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateOutboundEmailContactMessage

- **Signature**: `updateOutboundEmailContactMessage(request: Operations.UpdateOutboundEmailContactMessageRequest, options?: RequestOptions): ApiPromise<UpdateOutboundEmailContactMessageResponse, Operations.UpdateOutboundEmailContactMessageError>`
- **Wire**: `PUT /instances/{InstanceId}/contacts/{ContactId}/outbound-email-message`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateOutboundEmailContactMessageResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateOutboundEmailContactMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateOutboundEmailContactMessageRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `contactId` | `path` | `ContactId` | `string` | yes |
| `body` | `body` | — | `InstancesContactsOutboundEmailMessageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstancesContactsOutboundEmailMessageRequest` | `instancesContactsOutboundEmailMessageRequestSchema` | `src/models/instances-contacts-outbound-email-message-request.ts` |
| `UpdateOutboundEmailContactMessageResponse` | `updateOutboundEmailContactMessageResponseSchema` | `src/models/update-outbound-email-contact-message-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateQueueMaxContacts

- **Signature**: `updateQueueMaxContacts(request: Operations.UpdateQueueMaxContactsRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateQueueMaxContactsError>`
- **Wire**: `POST /queues/{InstanceId}/{QueueId}/max-contacts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateQueueMaxContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateQueueMaxContactsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `body` | `body` | — | `QueuesMaxContactsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesMaxContactsRequest` | `queuesMaxContactsRequestSchema` | `src/models/queues-max-contacts-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateQueueOutboundCallerConfig

- **Signature**: `updateQueueOutboundCallerConfig(request: Operations.UpdateQueueOutboundCallerConfigRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateQueueOutboundCallerConfigError>`
- **Wire**: `POST /queues/{InstanceId}/{QueueId}/outbound-caller-config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateQueueOutboundCallerConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateQueueOutboundCallerConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `body` | `body` | — | `QueuesOutboundCallerConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesOutboundCallerConfigRequest` | `queuesOutboundCallerConfigRequestSchema` | `src/models/queues-outbound-caller-config-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateQueueOutboundEmailConfig

- **Signature**: `updateQueueOutboundEmailConfig(request: Operations.UpdateQueueOutboundEmailConfigRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateQueueOutboundEmailConfigError>`
- **Wire**: `POST /queues/{InstanceId}/{QueueId}/outbound-email-config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateQueueOutboundEmailConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conditionalOperationFailedException"` [409] `ConditionalOperationFailedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateQueueOutboundEmailConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `body` | `body` | — | `QueuesOutboundEmailConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesOutboundEmailConfigRequest` | `queuesOutboundEmailConfigRequestSchema` | `src/models/queues-outbound-email-config-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConditionalOperationFailedException` | `conditionalOperationFailedExceptionSchema` | `src/models/conditional-operation-failed-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateQueueStatus

- **Signature**: `updateQueueStatus(request: Operations.UpdateQueueStatusRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateQueueStatusError>`
- **Wire**: `POST /queues/{InstanceId}/{QueueId}/status`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateQueueStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateQueueStatusRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `queueId` | `path` | `QueueId` | `string` | yes |
| `body` | `body` | — | `QueuesStatusRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueuesStatusRequest` | `queuesStatusRequestSchema` | `src/models/queues-status-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateRoutingProfileAgentAvailabilityTimer

- **Signature**: `updateRoutingProfileAgentAvailabilityTimer(request: Operations.UpdateRoutingProfileAgentAvailabilityTimerRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateRoutingProfileAgentAvailabilityTimerError>`
- **Wire**: `POST /routing-profiles/{InstanceId}/{RoutingProfileId}/agent-availability-timer`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateRoutingProfileAgentAvailabilityTimerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRoutingProfileAgentAvailabilityTimerRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `routingProfileId` | `path` | `RoutingProfileId` | `string` | yes |
| `body` | `body` | — | `RoutingProfilesAgentAvailabilityTimerRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingProfilesAgentAvailabilityTimerRequest` | `routingProfilesAgentAvailabilityTimerRequestSchema` | `src/models/routing-profiles-agent-availability-timer-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateRoutingProfileConcurrency

- **Signature**: `updateRoutingProfileConcurrency(request: Operations.UpdateRoutingProfileConcurrencyRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateRoutingProfileConcurrencyError>`
- **Wire**: `POST /routing-profiles/{InstanceId}/{RoutingProfileId}/concurrency`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateRoutingProfileConcurrencyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRoutingProfileConcurrencyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `routingProfileId` | `path` | `RoutingProfileId` | `string` | yes |
| `body` | `body` | — | `RoutingProfilesConcurrencyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingProfilesConcurrencyRequest` | `routingProfilesConcurrencyRequestSchema` | `src/models/routing-profiles-concurrency-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateRoutingProfileDefaultOutboundQueue

- **Signature**: `updateRoutingProfileDefaultOutboundQueue(request: Operations.UpdateRoutingProfileDefaultOutboundQueueRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateRoutingProfileDefaultOutboundQueueError>`
- **Wire**: `POST /routing-profiles/{InstanceId}/{RoutingProfileId}/default-outbound-queue`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateRoutingProfileDefaultOutboundQueueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRoutingProfileDefaultOutboundQueueRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `routingProfileId` | `path` | `RoutingProfileId` | `string` | yes |
| `body` | `body` | — | `RoutingProfilesDefaultOutboundQueueRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingProfilesDefaultOutboundQueueRequest` | `routingProfilesDefaultOutboundQueueRequestSchema` | `src/models/routing-profiles-default-outbound-queue-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateTrafficDistribution

- **Signature**: `updateTrafficDistribution(request: Operations.UpdateTrafficDistributionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateTrafficDistributionError>`
- **Wire**: `PUT /traffic-distribution/{Id}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateTrafficDistributionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceConflictException"` [409] `ResourceConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateTrafficDistributionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `TrafficDistributionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrafficDistributionRequest` | `trafficDistributionRequestSchema` | `src/models/traffic-distribution-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceConflictException` | `resourceConflictExceptionSchema` | `src/models/resource-conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateUserHierarchy

- **Signature**: `updateUserHierarchy(request: Operations.UpdateUserHierarchyRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateUserHierarchyError>`
- **Wire**: `POST /users/{InstanceId}/{UserId}/hierarchy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateUserHierarchyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateUserHierarchyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userId` | `path` | `UserId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `UsersHierarchyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersHierarchyRequest` | `usersHierarchyRequestSchema` | `src/models/users-hierarchy-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateUserHierarchyStructure

- **Signature**: `updateUserHierarchyStructure(request: Operations.UpdateUserHierarchyStructureRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateUserHierarchyStructureError>`
- **Wire**: `POST /user-hierarchy-structure/{InstanceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateUserHierarchyStructureError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceInUseExceptionAmazonConnectServiceOperationsApi"` [409] `ResourceInUseExceptionAmazonConnectServiceOperationsApi` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateUserHierarchyStructureRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `UserHierarchyStructureRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserHierarchyStructureRequest` | `userHierarchyStructureRequestSchema` | `src/models/user-hierarchy-structure-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceInUseExceptionAmazonConnectServiceOperationsApi` | `resourceInUseExceptionAmazonConnectServiceOperationsApiSchema` | `src/models/resource-in-use-exception-amazon-connect-service-operations-api.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateUserPhoneConfig

- **Signature**: `updateUserPhoneConfig(request: Operations.UpdateUserPhoneConfigRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateUserPhoneConfigError>`
- **Wire**: `POST /users/{InstanceId}/{UserId}/phone-config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateUserPhoneConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateUserPhoneConfigRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userId` | `path` | `UserId` | `string` | yes |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `UsersPhoneConfigRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersPhoneConfigRequest` | `usersPhoneConfigRequestSchema` | `src/models/users-phone-config-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateUserProficiencies

- **Signature**: `updateUserProficiencies(request: Operations.UpdateUserProficienciesRequest, options?: RequestOptions): ApiPromise<string, Operations.UpdateUserProficienciesError>`
- **Wire**: `POST /users/{InstanceId}/{UserId}/proficiencies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateUserProficienciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateUserProficienciesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `userId` | `path` | `UserId` | `string` | yes |
| `body` | `body` | — | `UsersProficienciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersProficienciesRequest` | `usersProficienciesRequestSchema` | `src/models/users-proficiencies-request.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateWorkspaceTheme

- **Signature**: `updateWorkspaceTheme(request: Operations.UpdateWorkspaceThemeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateWorkspaceThemeError>`
- **Wire**: `POST /workspaces/{InstanceId}/{WorkspaceId}/theme`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateWorkspaceThemeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateWorkspaceThemeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `body` | `body` | — | `WorkspacesThemeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesThemeRequest` | `workspacesThemeRequestSchema` | `src/models/workspaces-theme-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateWorkspaceVisibility

- **Signature**: `updateWorkspaceVisibility(request: Operations.UpdateWorkspaceVisibilityRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateWorkspaceVisibilityError>`
- **Wire**: `POST /workspaces/{InstanceId}/{WorkspaceId}/visibility`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Operations.UpdateWorkspaceVisibilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateWorkspaceVisibilityRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `workspaceId` | `path` | `WorkspaceId` | `string` | yes |
| `body` | `body` | — | `WorkspacesVisibilityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesVisibilityRequest` | `workspacesVisibilityRequestSchema` | `src/models/workspaces-visibility-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

