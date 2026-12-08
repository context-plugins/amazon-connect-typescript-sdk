import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  activateEvaluationFormResponseSchema,
  type ActivateEvaluationFormResponse,
} from "../models/activate-evaluation-form-response.js";
import {
  associateSecurityKeyResponseSchema,
  type AssociateSecurityKeyResponse,
} from "../models/associate-security-key-response.js";
import {
  associateSecurityProfilesRequestSchema,
  type AssociateSecurityProfilesRequest,
} from "../models/associate-security-profiles-request.js";
import {
  associateWorkspaceResponseSchema,
  type AssociateWorkspaceResponse,
} from "../models/associate-workspace-response.js";
import {
  attachedFilesFilesRequestSchema,
  type AttachedFilesFilesRequest,
} from "../models/attached-files-files-request.js";
import { authCodeRequestSchema, type AuthCodeRequest } from "../models/auth-code-request.js";
import {
  authenticationProfilesRequestSchema,
  type AuthenticationProfilesRequest,
} from "../models/authentication-profiles-request.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  batchCreateRelatedItemResponseSchema,
  type BatchCreateRelatedItemResponse,
} from "../models/batch-create-related-item-response.js";
import {
  batchGetCalculatedAttributeForProfileResponseSchema,
  type BatchGetCalculatedAttributeForProfileResponse,
} from "../models/batch-get-calculated-attribute-for-profile-response.js";
import {
  batchGetCaseRuleResponseSchema,
  type BatchGetCaseRuleResponse,
} from "../models/batch-get-case-rule-response.js";
import {
  batchGetFieldResponseSchema,
  type BatchGetFieldResponse,
} from "../models/batch-get-field-response.js";
import {
  batchGetFlowAssociationResponseSchema,
  type BatchGetFlowAssociationResponse,
} from "../models/batch-get-flow-association-response.js";
import {
  batchGetProfileResponseSchema,
  type BatchGetProfileResponse,
} from "../models/batch-get-profile-response.js";
import {
  batchPutFieldOptionsResponseSchema,
  type BatchPutFieldOptionsResponse,
} from "../models/batch-put-field-options-response.js";
import {
  batchUpdateCaseResponseSchema,
  type BatchUpdateCaseResponse,
} from "../models/batch-update-case-response.js";
import {
  campaignsDialRequestsRequestSchema,
  type CampaignsDialRequestsRequest,
} from "../models/campaigns-dial-requests-request.js";
import {
  campaignsDialerConfigRequestSchema,
  type CampaignsDialerConfigRequest,
} from "../models/campaigns-dialer-config-request.js";
import {
  campaignsOutboundCallConfigRequestSchema,
  type CampaignsOutboundCallConfigRequest,
} from "../models/campaigns-outbound-call-config-request.js";
import {
  campaignsStateRequestSchema,
  type CampaignsStateRequest,
} from "../models/campaigns-state-request.js";
import {
  campaignsSummaryRequestSchema,
  type CampaignsSummaryRequest,
} from "../models/campaigns-summary-request.js";
import {
  casesAccessDeniedExceptionSchema,
  type CasesAccessDeniedException,
} from "../models/cases-access-denied-exception.js";
import {
  casesBatchCreateRelatedItemRequestSchema,
  type CasesBatchCreateRelatedItemRequest,
} from "../models/cases-batch-create-related-item-request.js";
import {
  casesBatchUpdateCaseRequestSchema,
  type CasesBatchUpdateCaseRequest,
} from "../models/cases-batch-update-case-request.js";
import {
  casesConflictExceptionSchema,
  type CasesConflictException,
} from "../models/cases-conflict-exception.js";
import {
  casesResourceNotFoundExceptionSchema,
  type CasesResourceNotFoundException,
} from "../models/cases-resource-not-found-exception.js";
import {
  casesServiceQuotaExceededExceptionSchema,
  type CasesServiceQuotaExceededException,
} from "../models/cases-service-quota-exceeded-exception.js";
import {
  casesThrottlingExceptionSchema,
  type CasesThrottlingException,
} from "../models/cases-throttling-exception.js";
import {
  chatIntegrationEventRequestSchema,
  type ChatIntegrationEventRequest,
} from "../models/chat-integration-event-request.js";
import {
  conditionalOperationFailedExceptionSchema,
  type ConditionalOperationFailedException,
} from "../models/conditional-operation-failed-exception.js";
import {
  connectCampaignsAccessDeniedExceptionSchema,
  type ConnectCampaignsAccessDeniedException,
} from "../models/connect-campaigns-access-denied-exception.js";
import {
  connectCampaignsConflictExceptionSchema,
  type ConnectCampaignsConflictException,
} from "../models/connect-campaigns-conflict-exception.js";
import {
  connectCampaignsInternalServerExceptionSchema,
  type ConnectCampaignsInternalServerException,
} from "../models/connect-campaigns-internal-server-exception.js";
import {
  connectCampaignsResourceNotFoundExceptionSchema,
  type ConnectCampaignsResourceNotFoundException,
} from "../models/connect-campaigns-resource-not-found-exception.js";
import {
  connectCampaignsThrottlingExceptionSchema,
  type ConnectCampaignsThrottlingException,
} from "../models/connect-campaigns-throttling-exception.js";
import {
  connectCampaignsValidationExceptionSchema,
  type ConnectCampaignsValidationException,
} from "../models/connect-campaigns-validation-exception.js";
import {
  contactEvaluationsSubmitRequestSchema,
  type ContactEvaluationsSubmitRequest,
} from "../models/contact-evaluations-submit-request.js";
import {
  contactInteractionTypeListEvaluationFormAiVersionsSchema,
  type ContactInteractionTypeListEvaluationFormAiVersions,
} from "../models/contact-interaction-type-list-evaluation-form-ai-versions.js";
import {
  contactLensAccessDeniedExceptionSchema,
  type ContactLensAccessDeniedException,
} from "../models/contact-lens-access-denied-exception.js";
import {
  contactLensInternalServiceExceptionSchema,
  type ContactLensInternalServiceException,
} from "../models/contact-lens-internal-service-exception.js";
import {
  contactLensInvalidRequestExceptionSchema,
  type ContactLensInvalidRequestException,
} from "../models/contact-lens-invalid-request-exception.js";
import {
  contactLensResourceNotFoundExceptionSchema,
  type ContactLensResourceNotFoundException,
} from "../models/contact-lens-resource-not-found-exception.js";
import {
  contactLensThrottlingExceptionSchema,
  type ContactLensThrottlingException,
} from "../models/contact-lens-throttling-exception.js";
import {
  contactsAssociateUserRequestSchema,
  type ContactsAssociateUserRequest,
} from "../models/contacts-associate-user-request.js";
import {
  contactsRoutingDataRequestSchema,
  type ContactsRoutingDataRequest,
} from "../models/contacts-routing-data-request.js";
import {
  createAttachedFileResponseSchema,
  type CreateAttachedFileResponse,
} from "../models/create-attached-file-response.js";
import {
  createAuthCodeResponseSchema,
  type CreateAuthCodeResponse,
} from "../models/create-auth-code-response.js";
import {
  createPushNotificationRegistrationResponseSchema,
  type CreatePushNotificationRegistrationResponse,
} from "../models/create-push-notification-registration-response.js";
import {
  createSegmentEstimateResponseSchema,
  type CreateSegmentEstimateResponse,
} from "../models/create-segment-estimate-response.js";
import {
  createSegmentSnapshotResponseSchema,
  type CreateSegmentSnapshotResponse,
} from "../models/create-segment-snapshot-response.js";
import {
  createVocabularyResponseSchema,
  type CreateVocabularyResponse,
} from "../models/create-vocabulary-response.js";
import {
  crossRegionRoutingRequestSchema,
  type CrossRegionRoutingRequest,
} from "../models/cross-region-routing-request.js";
import {
  deactivateEvaluationFormResponseSchema,
  type DeactivateEvaluationFormResponse,
} from "../models/deactivate-evaluation-form-response.js";
import {
  defaultVocabularyRequestSchema,
  type DefaultVocabularyRequest,
} from "../models/default-vocabulary-request.js";
import {
  defaultVocabularySummaryRequestSchema,
  type DefaultVocabularySummaryRequest,
} from "../models/default-vocabulary-summary-request.js";
import {
  deleteVocabularyResponseSchema,
  type DeleteVocabularyResponse,
} from "../models/delete-vocabulary-response.js";
import {
  describeAuthenticationProfileResponseSchema,
  type DescribeAuthenticationProfileResponse,
} from "../models/describe-authentication-profile-response.js";
import {
  describeUserHierarchyStructureResponseSchema,
  type DescribeUserHierarchyStructureResponse,
} from "../models/describe-user-hierarchy-structure-response.js";
import {
  describeVocabularyResponseSchema,
  type DescribeVocabularyResponse,
} from "../models/describe-vocabulary-response.js";
import {
  detectProfileObjectTypeResponseSchema,
  type DetectProfileObjectTypeResponse,
} from "../models/detect-profile-object-type-response.js";
import {
  disassociateSecurityProfilesRequestSchema,
  type DisassociateSecurityProfilesRequest,
} from "../models/disassociate-security-profiles-request.js";
import {
  disassociateWorkspaceResponseSchema,
  type DisassociateWorkspaceResponse,
} from "../models/disassociate-workspace-response.js";
import {
  domainsBatchGetProfilesRequestSchema,
  type DomainsBatchGetProfilesRequest,
} from "../models/domains-batch-get-profiles-request.js";
import {
  domainsCalculatedAttributesBatchGetForProfilesRequestSchema,
  type DomainsCalculatedAttributesBatchGetForProfilesRequest,
} from "../models/domains-calculated-attributes-batch-get-for-profiles-request.js";
import {
  domainsCasesAuditHistoryRequestSchema,
  type DomainsCasesAuditHistoryRequest,
} from "../models/domains-cases-audit-history-request.js";
import {
  domainsCasesMergeRequestSchema,
  type DomainsCasesMergeRequest,
} from "../models/domains-cases-merge-request.js";
import {
  domainsCasesRelatedItemsSearchRequestSchema,
  type DomainsCasesRelatedItemsSearchRequest,
} from "../models/domains-cases-related-items-search-request.js";
import {
  domainsCasesSearchRequestSchema,
  type DomainsCasesSearchRequest,
} from "../models/domains-cases-search-request.js";
import {
  domainsDetectObjectTypesRequestSchema,
  type DomainsDetectObjectTypesRequest,
} from "../models/domains-detect-object-types-request.js";
import {
  domainsFieldsBatchRequestSchema,
  type DomainsFieldsBatchRequest,
} from "../models/domains-fields-batch-request.js";
import {
  domainsFieldsOptionsRequestSchema,
  type DomainsFieldsOptionsRequest,
} from "../models/domains-fields-options-request.js";
import {
  domainsListCasesForContactRequestSchema,
  type DomainsListCasesForContactRequest,
} from "../models/domains-list-cases-for-contact-request.js";
import {
  domainsMatchesRequestSchema,
  type DomainsMatchesRequest,
} from "../models/domains-matches-request.js";
import {
  domainsProfilesRecommendationsRequestSchema,
  type DomainsProfilesRecommendationsRequest,
} from "../models/domains-profiles-recommendations-request.js";
import {
  domainsRecommendationsRequestSchema,
  type DomainsRecommendationsRequest,
} from "../models/domains-recommendations-request.js";
import {
  domainsRelatedItemsSearchRequestSchema,
  type DomainsRelatedItemsSearchRequest,
} from "../models/domains-related-items-search-request.js";
import {
  domainsRulesBatchRequestSchema,
  type DomainsRulesBatchRequest,
} from "../models/domains-rules-batch-request.js";
import {
  domainsSegmentEstimatesRequestSchema,
  type DomainsSegmentEstimatesRequest,
} from "../models/domains-segment-estimates-request.js";
import {
  domainsSegmentsMembershipRequestSchema,
  type DomainsSegmentsMembershipRequest,
} from "../models/domains-segments-membership-request.js";
import {
  domainsSegmentsSnapshotsRequestSchema,
  type DomainsSegmentsSnapshotsRequest,
} from "../models/domains-segments-snapshots-request.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  emailAddressesAssociateAliasRequestSchema,
  type EmailAddressesAssociateAliasRequest,
} from "../models/email-addresses-associate-alias-request.js";
import {
  emailAddressesDisassociateAliasRequestSchema,
  type EmailAddressesDisassociateAliasRequest,
} from "../models/email-addresses-disassociate-alias-request.js";
import {
  entitySecurityProfilesSummaryRequestSchema,
  type EntitySecurityProfilesSummaryRequest,
} from "../models/entity-security-profiles-summary-request.js";
import {
  evaluationFormsActivateRequestSchema,
  type EvaluationFormsActivateRequest,
} from "../models/evaluation-forms-activate-request.js";
import {
  evaluationFormsDeactivateRequestSchema,
  type EvaluationFormsDeactivateRequest,
} from "../models/evaluation-forms-deactivate-request.js";
import {
  evaluationFormsValidateRequestSchema,
  type EvaluationFormsValidateRequest,
} from "../models/evaluation-forms-validate-request.js";
import {
  flowAssociationsBatchRequestSchema,
  type FlowAssociationsBatchRequest,
} from "../models/flow-associations-batch-request.js";
import {
  getCampaignStateBatchResponseSchema,
  type GetCampaignStateBatchResponse,
} from "../models/get-campaign-state-batch-response.js";
import {
  getCampaignStateResponseSchema,
  type GetCampaignStateResponse,
} from "../models/get-campaign-state-response.js";
import {
  getCaseAuditEventsResponseSchema,
  type GetCaseAuditEventsResponse,
} from "../models/get-case-audit-events-response.js";
import {
  getCaseEventConfigurationResponseSchema,
  type GetCaseEventConfigurationResponse,
} from "../models/get-case-event-configuration-response.js";
import {
  getCrossRegionRoutingResponseSchema,
  type GetCrossRegionRoutingResponse,
} from "../models/get-cross-region-routing-response.js";
import {
  getEffectiveHoursOfOperationsResponseSchema,
  type GetEffectiveHoursOfOperationsResponse,
} from "../models/get-effective-hours-of-operations-response.js";
import {
  getEvaluationFormValidationResponseSchema,
  type GetEvaluationFormValidationResponse,
} from "../models/get-evaluation-form-validation-response.js";
import { getMatchesResponseSchema, type GetMatchesResponse } from "../models/get-matches-response.js";
import {
  getMergeCasesStatusResponseSchema,
  type GetMergeCasesStatusResponse,
} from "../models/get-merge-cases-status-response.js";
import {
  getObjectTypeAttributeStatisticsResponseSchema,
  type GetObjectTypeAttributeStatisticsResponse,
} from "../models/get-object-type-attribute-statistics-response.js";
import {
  getProfileHistoryRecordResponseSchema,
  type GetProfileHistoryRecordResponse,
} from "../models/get-profile-history-record-response.js";
import {
  getProfileRecommendationsResponseSchema,
  type GetProfileRecommendationsResponse,
} from "../models/get-profile-recommendations-response.js";
import {
  getPromptFileResponseSchema,
  type GetPromptFileResponse,
} from "../models/get-prompt-file-response.js";
import {
  getSegmentEstimateResponseSchema,
  type GetSegmentEstimateResponse,
} from "../models/get-segment-estimate-response.js";
import {
  getSegmentMembershipResponseSchema,
  type GetSegmentMembershipResponse,
} from "../models/get-segment-membership-response.js";
import {
  getSegmentSnapshotResponseSchema,
  type GetSegmentSnapshotResponse,
} from "../models/get-segment-snapshot-response.js";
import {
  getSimilarProfilesResponseSchema,
  type GetSimilarProfilesResponse,
} from "../models/get-similar-profiles-response.js";
import {
  getTestCaseExecutionSummaryResponseSchema,
  type GetTestCaseExecutionSummaryResponse,
} from "../models/get-test-case-execution-summary-response.js";
import {
  getTrafficDistributionResponseSchema,
  type GetTrafficDistributionResponse,
} from "../models/get-traffic-distribution-response.js";
import {
  getUploadJobPathResponseSchema,
  type GetUploadJobPathResponse,
} from "../models/get-upload-job-path-response.js";
import {
  getWorkflowStepsResponseSchema,
  type GetWorkflowStepsResponse,
} from "../models/get-workflow-steps-response.js";
import {
  hoursOfOperationsAssociateHoursRequestSchema,
  type HoursOfOperationsAssociateHoursRequest,
} from "../models/hours-of-operations-associate-hours-request.js";
import {
  hoursOfOperationsDisassociateHoursRequestSchema,
  type HoursOfOperationsDisassociateHoursRequest,
} from "../models/hours-of-operations-disassociate-hours-request.js";
import { idempotencyExceptionSchema, type IdempotencyException } from "../models/idempotency-exception.js";
import {
  instanceApprovedOriginRequestSchema,
  type InstanceApprovedOriginRequest,
} from "../models/instance-approved-origin-request.js";
import { instanceBotRequestSchema, type InstanceBotRequest } from "../models/instance-bot-request.js";
import {
  instanceLambdaFunctionRequestSchema,
  type InstanceLambdaFunctionRequest,
} from "../models/instance-lambda-function-request.js";
import {
  instanceLexBotRequestSchema,
  type InstanceLexBotRequest,
} from "../models/instance-lex-bot-request.js";
import {
  instanceOutboundEmailRequestSchema,
  type InstanceOutboundEmailRequest,
} from "../models/instance-outbound-email-request.js";
import {
  instanceOutboundWebNotificationRequestSchema,
  type InstanceOutboundWebNotificationRequest,
} from "../models/instance-outbound-web-notification-request.js";
import {
  instanceReplicateRequestSchema,
  type InstanceReplicateRequest,
} from "../models/instance-replicate-request.js";
import {
  instanceSecurityKeyRequestSchema,
  type InstanceSecurityKeyRequest,
} from "../models/instance-security-key-request.js";
import {
  instancesContactsOutboundEmailMessageRequestSchema,
  type InstancesContactsOutboundEmailMessageRequest,
} from "../models/instances-contacts-outbound-email-message-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidActiveRegionExceptionSchema,
  type InvalidActiveRegionException,
} from "../models/invalid-active-region-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  languageCodeAssociateDefaultVocabularySchema,
  type LanguageCodeAssociateDefaultVocabulary,
} from "../models/language-code-associate-default-vocabulary.js";
import { lexVersionSchema, type LexVersion } from "../models/lex-version.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listAnalyticsDataLakeDataSetsResponseSchema,
  type ListAnalyticsDataLakeDataSetsResponse,
} from "../models/list-analytics-data-lake-data-sets-response.js";
import {
  listApprovedOriginsResponseSchema,
  type ListApprovedOriginsResponse,
} from "../models/list-approved-origins-response.js";
import {
  listAuthenticationProfilesResponseSchema,
  type ListAuthenticationProfilesResponse,
} from "../models/list-authentication-profiles-response.js";
import { listBotsResponseSchema, type ListBotsResponse } from "../models/list-bots-response.js";
import {
  listCampaignsResponseSchema,
  type ListCampaignsResponse,
} from "../models/list-campaigns-response.js";
import {
  listCaseRulesResponseSchema,
  type ListCaseRulesResponse,
} from "../models/list-case-rules-response.js";
import {
  listCasesForContactResponseSchema,
  type ListCasesForContactResponse,
} from "../models/list-cases-for-contact-response.js";
import {
  listChildHoursOfOperationsResponseSchema,
  type ListChildHoursOfOperationsResponse,
} from "../models/list-child-hours-of-operations-response.js";
import {
  listContactFlowAliasesResponseSchema,
  type ListContactFlowAliasesResponse,
} from "../models/list-contact-flow-aliases-response.js";
import {
  listContactFlowModuleAliasesResponseSchema,
  type ListContactFlowModuleAliasesResponse,
} from "../models/list-contact-flow-module-aliases-response.js";
import {
  listContactFlowModulesResponseSchema,
  type ListContactFlowModulesResponse,
} from "../models/list-contact-flow-modules-response.js";
import {
  listDefaultVocabulariesResponseSchema,
  type ListDefaultVocabulariesResponse,
} from "../models/list-default-vocabularies-response.js";
import {
  listEntitySecurityProfilesResponseSchema,
  type ListEntitySecurityProfilesResponse,
} from "../models/list-entity-security-profiles-response.js";
import {
  listEvaluationFormAiVersionsResponseSchema,
  type ListEvaluationFormAiVersionsResponse,
} from "../models/list-evaluation-form-ai-versions-response.js";
import {
  listFieldOptionsResponseSchema,
  type ListFieldOptionsResponse,
} from "../models/list-field-options-response.js";
import { listFieldsResponseSchema, type ListFieldsResponse } from "../models/list-fields-response.js";
import {
  listFlowAssociationsResponseSchema,
  type ListFlowAssociationsResponse,
} from "../models/list-flow-associations-response.js";
import {
  listInstanceStorageConfigsResponseSchema,
  type ListInstanceStorageConfigsResponse,
} from "../models/list-instance-storage-configs-response.js";
import {
  listLambdaFunctionsResponseSchema,
  type ListLambdaFunctionsResponse,
} from "../models/list-lambda-functions-response.js";
import { listLayoutsResponseSchema, type ListLayoutsResponse } from "../models/list-layouts-response.js";
import { listLexBotsResponseSchema, type ListLexBotsResponse } from "../models/list-lex-bots-response.js";
import {
  listPhoneNumbersResponseSchema,
  type ListPhoneNumbersResponse,
} from "../models/list-phone-numbers-response.js";
import { listPromptsResponseSchema, type ListPromptsResponse } from "../models/list-prompts-response.js";
import { listQueuesResponseSchema, type ListQueuesResponse } from "../models/list-queues-response.js";
import {
  listRealtimeContactAnalysisSegmentsResponseSchema,
  type ListRealtimeContactAnalysisSegmentsResponse,
} from "../models/list-realtime-contact-analysis-segments-response.js";
import {
  listRecommenderRecipesResponseSchema,
  type ListRecommenderRecipesResponse,
} from "../models/list-recommender-recipes-response.js";
import {
  listReplicationFindingsResponseSchema,
  type ListReplicationFindingsResponse,
} from "../models/list-replication-findings-response.js";
import {
  listRoutingProfileManualAssignmentQueuesResponseSchema,
  type ListRoutingProfileManualAssignmentQueuesResponse,
} from "../models/list-routing-profile-manual-assignment-queues-response.js";
import {
  listRoutingProfilesResponseSchema,
  type ListRoutingProfilesResponse,
} from "../models/list-routing-profiles-response.js";
import {
  listSecurityKeysResponseSchema,
  type ListSecurityKeysResponse,
} from "../models/list-security-keys-response.js";
import {
  listSecurityProfileAiAgentsResponseSchema,
  type ListSecurityProfileAiAgentsResponse,
} from "../models/list-security-profile-ai-agents-response.js";
import {
  listSecurityProfileApplicationsResponseSchema,
  type ListSecurityProfileApplicationsResponse,
} from "../models/list-security-profile-applications-response.js";
import {
  listSecurityProfileFlowModulesResponseSchema,
  type ListSecurityProfileFlowModulesResponse,
} from "../models/list-security-profile-flow-modules-response.js";
import {
  listSecurityProfilePermissionsResponseSchema,
  type ListSecurityProfilePermissionsResponse,
} from "../models/list-security-profile-permissions-response.js";
import {
  listSecurityProfilesResponseSchema,
  type ListSecurityProfilesResponse,
} from "../models/list-security-profiles-response.js";
import {
  listSegmentSubscriptionEventsResponseSchema,
  type ListSegmentSubscriptionEventsResponse,
} from "../models/list-segment-subscription-events-response.js";
import {
  listTemplatesResponseSchema,
  type ListTemplatesResponse,
} from "../models/list-templates-response.js";
import {
  listTestCaseExecutionRecordsResponseSchema,
  type ListTestCaseExecutionRecordsResponse,
} from "../models/list-test-case-execution-records-response.js";
import {
  listTestCaseExecutionsResponseSchema,
  type ListTestCaseExecutionsResponse,
} from "../models/list-test-case-executions-response.js";
import {
  listTestCasesResponseSchema,
  type ListTestCasesResponse,
} from "../models/list-test-cases-response.js";
import {
  listTrafficDistributionGroupsResponseSchema,
  type ListTrafficDistributionGroupsResponse,
} from "../models/list-traffic-distribution-groups-response.js";
import {
  listUserHierarchyGroupsResponseSchema,
  type ListUserHierarchyGroupsResponse,
} from "../models/list-user-hierarchy-groups-response.js";
import {
  listUserProficienciesResponseSchema,
  type ListUserProficienciesResponse,
} from "../models/list-user-proficiencies-response.js";
import { listUsersResponseSchema, type ListUsersResponse } from "../models/list-users-response.js";
import {
  phoneNumberCountryCodeListPhoneNumbersSchema,
  type PhoneNumberCountryCodeListPhoneNumbers,
} from "../models/phone-number-country-code-list-phone-numbers.js";
import {
  phoneNumberTypeListPhoneNumbersSchema,
  type PhoneNumberTypeListPhoneNumbers,
} from "../models/phone-number-type-list-phone-numbers.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import {
  pushNotificationRegistrationsRequestSchema,
  type PushNotificationRegistrationsRequest,
} from "../models/push-notification-registrations-request.js";
import {
  putDialRequestBatchResponseSchema,
  type PutDialRequestBatchResponse,
} from "../models/put-dial-request-batch-response.js";
import {
  putOutboundRequestBatchResponseSchema,
  type PutOutboundRequestBatchResponse,
} from "../models/put-outbound-request-batch-response.js";
import {
  putProfileOutboundRequestBatchResponseSchema,
  type PutProfileOutboundRequestBatchResponse,
} from "../models/put-profile-outbound-request-batch-response.js";
import { queueTypeListQueuesSchema, type QueueTypeListQueues } from "../models/queue-type-list-queues.js";
import {
  queuesAssociateEmailAddressesRequestSchema,
  type QueuesAssociateEmailAddressesRequest,
} from "../models/queues-associate-email-addresses-request.js";
import {
  queuesAssociateQuickConnectsRequestSchema,
  type QueuesAssociateQuickConnectsRequest,
} from "../models/queues-associate-quick-connects-request.js";
import {
  queuesDisassociateEmailAddressesRequestSchema,
  type QueuesDisassociateEmailAddressesRequest,
} from "../models/queues-disassociate-email-addresses-request.js";
import {
  queuesDisassociateQuickConnectsRequestSchema,
  type QueuesDisassociateQuickConnectsRequest,
} from "../models/queues-disassociate-quick-connects-request.js";
import {
  queuesMaxContactsRequestSchema,
  type QueuesMaxContactsRequest,
} from "../models/queues-max-contacts-request.js";
import {
  queuesOutboundCallerConfigRequestSchema,
  type QueuesOutboundCallerConfigRequest,
} from "../models/queues-outbound-caller-config-request.js";
import {
  queuesOutboundEmailConfigRequestSchema,
  type QueuesOutboundEmailConfigRequest,
} from "../models/queues-outbound-email-config-request.js";
import { queuesStatusRequestSchema, type QueuesStatusRequest } from "../models/queues-status-request.js";
import {
  realtimeContactAnalysisAnalysisSegmentsRequestSchema,
  type RealtimeContactAnalysisAnalysisSegmentsRequest,
} from "../models/realtime-contact-analysis-analysis-segments-request.js";
import {
  replicateInstanceResponseSchema,
  type ReplicateInstanceResponse,
} from "../models/replicate-instance-response.js";
import {
  resourceConflictExceptionSchema,
  type ResourceConflictException,
} from "../models/resource-conflict-exception.js";
import {
  resourceInUseExceptionAmazonConnectServiceOperationsApiSchema,
  type ResourceInUseExceptionAmazonConnectServiceOperationsApi,
} from "../models/resource-in-use-exception-amazon-connect-service-operations-api.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  resourceTypeListFlowAssociationsSchema,
  type ResourceTypeListFlowAssociations,
} from "../models/resource-type-list-flow-associations.js";
import {
  resourceTypeListInstanceStorageConfigsSchema,
  type ResourceTypeListInstanceStorageConfigs,
} from "../models/resource-type-list-instance-storage-configs.js";
import {
  routingProfilesAgentAvailabilityTimerRequestSchema,
  type RoutingProfilesAgentAvailabilityTimerRequest,
} from "../models/routing-profiles-agent-availability-timer-request.js";
import {
  routingProfilesAssociateQueuesRequestSchema,
  type RoutingProfilesAssociateQueuesRequest,
} from "../models/routing-profiles-associate-queues-request.js";
import {
  routingProfilesConcurrencyRequestSchema,
  type RoutingProfilesConcurrencyRequest,
} from "../models/routing-profiles-concurrency-request.js";
import {
  routingProfilesDefaultOutboundQueueRequestSchema,
  type RoutingProfilesDefaultOutboundQueueRequest,
} from "../models/routing-profiles-default-outbound-queue-request.js";
import {
  routingProfilesDisassociateQueuesRequestSchema,
  type RoutingProfilesDisassociateQueuesRequest,
} from "../models/routing-profiles-disassociate-queues-request.js";
import {
  searchAgentStatusesRequestSchema,
  type SearchAgentStatusesRequest,
} from "../models/search-agent-statuses-request.js";
import {
  searchAgentStatusesResponseSchema,
  type SearchAgentStatusesResponse,
} from "../models/search-agent-statuses-response.js";
import {
  searchAllRelatedItemsResponseSchema,
  type SearchAllRelatedItemsResponse,
} from "../models/search-all-related-items-response.js";
import { searchCasesResponseSchema, type SearchCasesResponse } from "../models/search-cases-response.js";
import {
  searchContactEvaluationsRequestSchema,
  type SearchContactEvaluationsRequest,
} from "../models/search-contact-evaluations-request.js";
import {
  searchContactEvaluationsResponseSchema,
  type SearchContactEvaluationsResponse,
} from "../models/search-contact-evaluations-response.js";
import {
  searchContactFlowModulesRequestSchema,
  type SearchContactFlowModulesRequest,
} from "../models/search-contact-flow-modules-request.js";
import {
  searchContactFlowModulesResponseSchema,
  type SearchContactFlowModulesResponse,
} from "../models/search-contact-flow-modules-response.js";
import {
  searchContactFlowsRequestSchema,
  type SearchContactFlowsRequest,
} from "../models/search-contact-flows-request.js";
import {
  searchContactFlowsResponseSchema,
  type SearchContactFlowsResponse,
} from "../models/search-contact-flows-response.js";
import {
  searchDataTablesRequestSchema,
  type SearchDataTablesRequest,
} from "../models/search-data-tables-request.js";
import {
  searchDataTablesResponseSchema,
  type SearchDataTablesResponse,
} from "../models/search-data-tables-response.js";
import {
  searchEmailAddressesRequestSchema,
  type SearchEmailAddressesRequest,
} from "../models/search-email-addresses-request.js";
import {
  searchEmailAddressesResponseSchema,
  type SearchEmailAddressesResponse,
} from "../models/search-email-addresses-response.js";
import {
  searchEvaluationFormsRequestSchema,
  type SearchEvaluationFormsRequest,
} from "../models/search-evaluation-forms-request.js";
import {
  searchEvaluationFormsResponseSchema,
  type SearchEvaluationFormsResponse,
} from "../models/search-evaluation-forms-response.js";
import {
  searchHoursOfOperationOverridesRequestSchema,
  type SearchHoursOfOperationOverridesRequest,
} from "../models/search-hours-of-operation-overrides-request.js";
import {
  searchHoursOfOperationOverridesResponseSchema,
  type SearchHoursOfOperationOverridesResponse,
} from "../models/search-hours-of-operation-overrides-response.js";
import {
  searchHoursOfOperationsRequestSchema,
  type SearchHoursOfOperationsRequest,
} from "../models/search-hours-of-operations-request.js";
import {
  searchHoursOfOperationsResponseSchema,
  type SearchHoursOfOperationsResponse,
} from "../models/search-hours-of-operations-response.js";
import { searchMetricsRequestSchema, type SearchMetricsRequest } from "../models/search-metrics-request.js";
import {
  searchMetricsResponseSchema,
  type SearchMetricsResponse,
} from "../models/search-metrics-response.js";
import {
  searchNotificationsRequestSchema,
  type SearchNotificationsRequest,
} from "../models/search-notifications-request.js";
import {
  searchNotificationsResponseSchema,
  type SearchNotificationsResponse,
} from "../models/search-notifications-response.js";
import {
  searchPredefinedAttributesRequestSchema,
  type SearchPredefinedAttributesRequest,
} from "../models/search-predefined-attributes-request.js";
import {
  searchPredefinedAttributesResponseSchema,
  type SearchPredefinedAttributesResponse,
} from "../models/search-predefined-attributes-response.js";
import { searchPromptsRequestSchema, type SearchPromptsRequest } from "../models/search-prompts-request.js";
import {
  searchPromptsResponseSchema,
  type SearchPromptsResponse,
} from "../models/search-prompts-response.js";
import { searchQueuesRequestSchema, type SearchQueuesRequest } from "../models/search-queues-request.js";
import { searchQueuesResponseSchema, type SearchQueuesResponse } from "../models/search-queues-response.js";
import {
  searchQuickConnectsRequestSchema,
  type SearchQuickConnectsRequest,
} from "../models/search-quick-connects-request.js";
import {
  searchQuickConnectsResponseSchema,
  type SearchQuickConnectsResponse,
} from "../models/search-quick-connects-response.js";
import {
  searchRecommendationsResponseSchema,
  type SearchRecommendationsResponse,
} from "../models/search-recommendations-response.js";
import {
  searchRelatedItemsResponseSchema,
  type SearchRelatedItemsResponse,
} from "../models/search-related-items-response.js";
import {
  searchResourceTagsRequestSchema,
  type SearchResourceTagsRequest,
} from "../models/search-resource-tags-request.js";
import {
  searchResourceTagsResponseSchema,
  type SearchResourceTagsResponse,
} from "../models/search-resource-tags-response.js";
import {
  searchRoutingProfilesRequestSchema,
  type SearchRoutingProfilesRequest,
} from "../models/search-routing-profiles-request.js";
import {
  searchRoutingProfilesResponseSchema,
  type SearchRoutingProfilesResponse,
} from "../models/search-routing-profiles-response.js";
import { searchRulesRequestSchema, type SearchRulesRequest } from "../models/search-rules-request.js";
import { searchRulesResponseSchema, type SearchRulesResponse } from "../models/search-rules-response.js";
import {
  searchSecurityProfilesRequestSchema,
  type SearchSecurityProfilesRequest,
} from "../models/search-security-profiles-request.js";
import {
  searchSecurityProfilesResponseSchema,
  type SearchSecurityProfilesResponse,
} from "../models/search-security-profiles-response.js";
import {
  searchTestCasesRequestSchema,
  type SearchTestCasesRequest,
} from "../models/search-test-cases-request.js";
import {
  searchTestCasesResponseSchema,
  type SearchTestCasesResponse,
} from "../models/search-test-cases-response.js";
import {
  searchUserHierarchyGroupsRequestSchema,
  type SearchUserHierarchyGroupsRequest,
} from "../models/search-user-hierarchy-groups-request.js";
import {
  searchUserHierarchyGroupsResponseSchema,
  type SearchUserHierarchyGroupsResponse,
} from "../models/search-user-hierarchy-groups-response.js";
import { searchUsersRequestSchema, type SearchUsersRequest } from "../models/search-users-request.js";
import { searchUsersResponseSchema, type SearchUsersResponse } from "../models/search-users-response.js";
import { searchViewsRequestSchema, type SearchViewsRequest } from "../models/search-views-request.js";
import { searchViewsResponseSchema, type SearchViewsResponse } from "../models/search-views-response.js";
import {
  searchVocabulariesResponseSchema,
  type SearchVocabulariesResponse,
} from "../models/search-vocabularies-response.js";
import {
  searchWorkspaceAssociationsRequestSchema,
  type SearchWorkspaceAssociationsRequest,
} from "../models/search-workspace-associations-request.js";
import {
  searchWorkspaceAssociationsResponseSchema,
  type SearchWorkspaceAssociationsResponse,
} from "../models/search-workspace-associations-response.js";
import {
  searchWorkspacesRequestSchema,
  type SearchWorkspacesRequest,
} from "../models/search-workspaces-request.js";
import {
  searchWorkspacesResponseSchema,
  type SearchWorkspacesResponse,
} from "../models/search-workspaces-response.js";
import {
  sendChatIntegrationEventResponseSchema,
  type SendChatIntegrationEventResponse,
} from "../models/send-chat-integration-event-response.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startEvaluationFormValidationResponseSchema,
  type StartEvaluationFormValidationResponse,
} from "../models/start-evaluation-form-validation-response.js";
import {
  startTestCaseExecutionResponseSchema,
  type StartTestCaseExecutionResponse,
} from "../models/start-test-case-execution-response.js";
import {
  stateListContactFlowModulesSchema,
  type StateListContactFlowModules,
} from "../models/state-list-contact-flow-modules.js";
import { statusInitiatedSchema, type StatusInitiated } from "../models/status-initiated.js";
import {
  submitContactEvaluationResponseSchema,
  type SubmitContactEvaluationResponse,
} from "../models/submit-contact-evaluation-response.js";
import {
  testCasesStartExecutionRequestSchema,
  type TestCasesStartExecutionRequest,
} from "../models/test-cases-start-execution-request.js";
import {
  testCasesTestCaseExecutionIdStopExecutionRequestSchema,
  type TestCasesTestCaseExecutionIdStopExecutionRequest,
} from "../models/test-cases-test-case-execution-id-stop-execution-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  trafficDistributionRequestSchema,
  type TrafficDistributionRequest,
} from "../models/traffic-distribution-request.js";
import {
  updateOutboundEmailContactMessageResponseSchema,
  type UpdateOutboundEmailContactMessageResponse,
} from "../models/update-outbound-email-contact-message-response.js";
import {
  userHierarchyStructureRequestSchema,
  type UserHierarchyStructureRequest,
} from "../models/user-hierarchy-structure-request.js";
import {
  usersAssociateProficienciesRequestSchema,
  type UsersAssociateProficienciesRequest,
} from "../models/users-associate-proficiencies-request.js";
import {
  usersDisassociateProficienciesRequestSchema,
  type UsersDisassociateProficienciesRequest,
} from "../models/users-disassociate-proficiencies-request.js";
import {
  usersHierarchyRequestSchema,
  type UsersHierarchyRequest,
} from "../models/users-hierarchy-request.js";
import {
  usersPhoneConfigRequestSchema,
  type UsersPhoneConfigRequest,
} from "../models/users-phone-config-request.js";
import {
  usersProficienciesRequestSchema,
  type UsersProficienciesRequest,
} from "../models/users-proficiencies-request.js";
import {
  v2CampaignsChannelSubtypeConfigRequestSchema,
  type V2CampaignsChannelSubtypeConfigRequest,
} from "../models/v2-campaigns-channel-subtype-config-request.js";
import {
  v2CampaignsCommunicationTimeRequestSchema,
  type V2CampaignsCommunicationTimeRequest,
} from "../models/v2-campaigns-communication-time-request.js";
import {
  v2CampaignsEntryLimitsRequestSchema,
  type V2CampaignsEntryLimitsRequest,
} from "../models/v2-campaigns-entry-limits-request.js";
import {
  v2CampaignsFlowRequestSchema,
  type V2CampaignsFlowRequest,
} from "../models/v2-campaigns-flow-request.js";
import {
  v2CampaignsOutboundRequestsRequestSchema,
  type V2CampaignsOutboundRequestsRequest,
} from "../models/v2-campaigns-outbound-requests-request.js";
import {
  v2CampaignsProfileOutboundRequestsRequestSchema,
  type V2CampaignsProfileOutboundRequestsRequest,
} from "../models/v2-campaigns-profile-outbound-requests-request.js";
import {
  v2CampaignsScheduleRequestSchema,
  type V2CampaignsScheduleRequest,
} from "../models/v2-campaigns-schedule-request.js";
import {
  v2CampaignsSourceRequestSchema,
  type V2CampaignsSourceRequest,
} from "../models/v2-campaigns-source-request.js";
import {
  v2CampaignsStateRequestSchema,
  type V2CampaignsStateRequest,
} from "../models/v2-campaigns-state-request.js";
import {
  v2CampaignsSummaryRequestSchema,
  type V2CampaignsSummaryRequest,
} from "../models/v2-campaigns-summary-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import { vocabularyRequestSchema, type VocabularyRequest } from "../models/vocabulary-request.js";
import {
  vocabularySummaryRequestSchema,
  type VocabularySummaryRequest,
} from "../models/vocabulary-summary-request.js";
import {
  workspacesAssociateRequestSchema,
  type WorkspacesAssociateRequest,
} from "../models/workspaces-associate-request.js";
import {
  workspacesDisassociateRequestSchema,
  type WorkspacesDisassociateRequest,
} from "../models/workspaces-disassociate-request.js";
import {
  workspacesThemeRequestSchema,
  type WorkspacesThemeRequest,
} from "../models/workspaces-theme-request.js";
import {
  workspacesVisibilityRequestSchema,
  type WorkspacesVisibilityRequest,
} from "../models/workspaces-visibility-request.js";
import {
  xAmzTargetAmazonConnectServiceOperationsApiSchema,
  type XAmzTargetAmazonConnectServiceOperationsApi,
} from "../models/xamz-target-amazon-connect-service-operations-api.js";
import {
  xAmzTargetOptOutSpeakerSchema,
  type XAmzTargetOptOutSpeaker,
} from "../models/xamz-target-opt-out-speaker.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Activate Evaluation Form
   *
   * @remarks
   * Activates an evaluation form in the specified Connect Customer instance. After the evaluation
   * form is activated, it is available to start new evaluations based on the form.
   *
   * @returns Success
   *
   * @throws {@link Operations.ActivateEvaluationFormError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  activateEvaluationForm(
    request: Operations.ActivateEvaluationFormRequest,
    options?: RequestOptions,
  ): ApiPromise<ActivateEvaluationFormResponse, Operations.ActivateEvaluationFormError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/evaluation-forms/{InstanceId}/{EvaluationFormId}/activate"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationFormId", value: request.evaluationFormId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluationFormsActivateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: activateEvaluationFormResponseSchema },
        errorFactory: Operations.ActivateEvaluationFormError,
      },
      options,
    );
  }

  /**
   * Associate Approved Origin
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Associates an
   * approved origin to an Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateApprovedOriginError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateApprovedOrigin(
    request: Operations.AssociateApprovedOriginRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.AssociateApprovedOriginError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/approved-origin"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceApprovedOriginRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.AssociateApprovedOriginError,
      },
      options,
    );
  }

  /**
   * Associate Bot
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Allows the
   * specified Connect Customer instance to access the specified Amazon Lex or Amazon Lex V2 bot.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateBotError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateBot(
    request: Operations.AssociateBotRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.AssociateBotError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/bot"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceBotRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.AssociateBotError,
      },
      options,
    );
  }

  /**
   * Associate Contact With User
   *
   * @remarks
   * Associates a queued contact with an agent. Use cases Following are common uses cases for this
   * API: Programmatically assign queued contacts to available users. Leverage the IAM context key
   * connect:PreferredUserArn to restrict contact association to specific preferred user. Important
   * things to know Use this API with chat, email, task, and voice contacts. For voice callbacks,
   * this API does not support customer-first mode. This API can be used to offer a contact to an
   * agent even if the agent is currently at maximum concurrency for the channel. Use it to
   * associate contacts with users regardless of their current state, including custom states.
   * Ensure your application logic accounts for user availability before making associations. It
   * honors the IAM context key connect:PreferredUserArn to prevent unauthorized contact
   * associations. It respects the IAM context key connect:PreferredUserArn to enforce authorization
   * controls and prevent unauthorized contact associations. Verify that your IAM policies are
   * properly configured to support your intended use cases. The service quota Queues per routing
   * profile per instance applies to manually assigned queues, too. For more information about this
   * quot
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateContactWithUserError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateContactWithUser(
    request: Operations.AssociateContactWithUserRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AssociateContactWithUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contacts/{InstanceId}/{ContactId}/associate-user"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactsAssociateUserRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AssociateContactWithUserError,
      },
      options,
    );
  }

  /**
   * Associate Default Vocabulary
   *
   * @remarks
   * Associates an existing vocabulary as the default. Contact Lens for Connect Customer uses the
   * vocabulary in post-call and real-time analysis sessions for the given language.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateDefaultVocabularyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateDefaultVocabulary(
    request: Operations.AssociateDefaultVocabularyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AssociateDefaultVocabularyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/default-vocabulary/{InstanceId}/{LanguageCode}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          {
            name: "LanguageCode",
            value: request.languageCode,
            schema: languageCodeAssociateDefaultVocabularySchema,
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => defaultVocabularyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AssociateDefaultVocabularyError,
      },
      options,
    );
  }

  /**
   * Associate Email Address Alias
   *
   * @remarks
   * Associates an email address alias with an existing email address in an Connect Customer
   * instance. This creates a forwarding relationship where emails sent to the alias email address
   * are automatically forwarded to the primary email address. Use cases Following are common uses
   * cases for this API: Unified customer support: Create multiple entry points (for example,
   * support@example.com, help@example.com, customercare@example.com) that all forward to a single
   * agent queue for streamlined management. Department consolidation: Forward emails from legacy
   * department addresses (for example, sales@example.com, info@example.com) to a centralized
   * customer service email during organizational restructuring. Brand management: Enable you to use
   * familiar brand-specific email addresses that forward to the appropriate Connect Customer
   * instance email address. Important things to know Each email address can have a maximum of one
   * alias. You cannot create multiple aliases for the same email address. If the alias email
   * address already receives direct emails, it continues to receive direct emails plus forwarded
   * emails. You cannot chain email aliases together (that is, create an alias of an alias).
   * AssociateE
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateEmailAddressAliasError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateEmailAddressAlias(
    request: Operations.AssociateEmailAddressAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AssociateEmailAddressAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/email-addresses/{InstanceId}/{EmailAddressId}/associate-alias"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "EmailAddressId", value: request.emailAddressId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => emailAddressesAssociateAliasRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AssociateEmailAddressAliasError,
      },
      options,
    );
  }

  /**
   * Associate Hours Of Operations
   *
   * @remarks
   * Associates a set of hours of operations with another hours of operation. For more information
   * about inheriting overrides from parent hours of operation, see Hours of operation overrides in
   * the Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateHoursOfOperationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateHoursOfOperations(
    request: Operations.AssociateHoursOfOperationsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.AssociateHoursOfOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/hours-of-operations/{InstanceId}/{HoursOfOperationId}/associate-hours",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => hoursOfOperationsAssociateHoursRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.AssociateHoursOfOperationsError,
      },
      options,
    );
  }

  /**
   * Associate Lambda Function
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Allows the
   * specified Connect Customer instance to access the specified Lambda function.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateLambdaFunctionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateLambdaFunction(
    request: Operations.AssociateLambdaFunctionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.AssociateLambdaFunctionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/lambda-function"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceLambdaFunctionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.AssociateLambdaFunctionError,
      },
      options,
    );
  }

  /**
   * Associate Lex Bot
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Allows the
   * specified Connect Customer instance to access the specified Amazon Lex V1 bot. This API only
   * supports the association of Amazon Lex V1 bots.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateLexBotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateLexBot(
    request: Operations.AssociateLexBotRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.AssociateLexBotError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/lex-bot"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceLexBotRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.AssociateLexBotError,
      },
      options,
    );
  }

  /**
   * Associate Queue Email Addresses
   *
   * @remarks
   * Associates a set of email addresses with a queue to enable agents to select different "From"
   * (system) email addresses when replying to inbound email contacts or initiating outbound email
   * contacts. This allows agents to handle email contacts across different brands and business
   * units within the same queue. Important things to know You can associate up to 49 additional
   * email addresses with a single queue, plus 1 default outbound email address, for a total of 50.
   * The email addresses must already exist in the Connect Customer instance before they can be
   * associated with a queue. Agents will be able to select from these associated email addresses
   * when handling email contacts in the queue. For inbound email contacts, agents can select from
   * email addresses associated with the queue where the contact was accepted. For outbound email
   * contacts, agents can select from email addresses associated with their default outbound queue
   * configured in their routing profile.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateQueueEmailAddressesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateQueueEmailAddresses(
    request: Operations.AssociateQueueEmailAddressesRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.AssociateQueueEmailAddressesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/associate-email-addresses"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queuesAssociateEmailAddressesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.AssociateQueueEmailAddressesError,
      },
      options,
    );
  }

  /**
   * Associate Queue Quick Connects
   *
   * @remarks
   * Associates a set of quick connects with a queue.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateQueueQuickConnectsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateQueueQuickConnects(
    request: Operations.AssociateQueueQuickConnectsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.AssociateQueueQuickConnectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/associate-quick-connects"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queuesAssociateQuickConnectsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.AssociateQueueQuickConnectsError,
      },
      options,
    );
  }

  /**
   * Associate Routing Profile Queues
   *
   * @remarks
   * Associates a set of queues with a routing profile.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateRoutingProfileQueuesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateRoutingProfileQueues(
    request: Operations.AssociateRoutingProfileQueuesRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.AssociateRoutingProfileQueuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/routing-profiles/{InstanceId}/{RoutingProfileId}/associate-queues",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "RoutingProfileId", value: request.routingProfileId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => routingProfilesAssociateQueuesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.AssociateRoutingProfileQueuesError,
      },
      options,
    );
  }

  /**
   * Associate Security Key
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Associates a
   * security key to the instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateSecurityKeyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateSecurityKey(
    request: Operations.AssociateSecurityKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateSecurityKeyResponse, Operations.AssociateSecurityKeyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/security-key"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceSecurityKeyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateSecurityKeyResponseSchema },
        errorFactory: Operations.AssociateSecurityKeyError,
      },
      options,
    );
  }

  /**
   * Associate Security Profiles
   *
   * @remarks
   * Associate security profiles with an Entity in an Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateSecurityProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateSecurityProfiles(
    request: Operations.AssociateSecurityProfilesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.AssociateSecurityProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/associate-security-profiles/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => associateSecurityProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.AssociateSecurityProfilesError,
      },
      options,
    );
  }

  /**
   * Associate User Proficiencies
   *
   * @remarks
   * Associates a set of proficiencies with a user.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateUserProficienciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateUserProficiencies(
    request: Operations.AssociateUserProficienciesRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.AssociateUserProficienciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/associate-proficiencies"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "UserId", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersAssociateProficienciesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.AssociateUserProficienciesError,
      },
      options,
    );
  }

  /**
   * Associate Workspace
   *
   * @remarks
   * Associates a workspace with one or more users or routing profiles, allowing them to access the
   * workspace's configured views and pages.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateWorkspace(
    request: Operations.AssociateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateWorkspaceResponse, Operations.AssociateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{InstanceId}/{WorkspaceId}/associate"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "WorkspaceId", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesAssociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateWorkspaceResponseSchema },
        errorFactory: Operations.AssociateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Batch Create Related Item
   *
   * @remarks
   * Creates a comment and associates it with multiple cases in a single request. All cases must
   * belong to the same domain. This operation supports only the Comment related item type. Each
   * case is processed independently. If some cases fail, the remaining cases still receive the
   * related item. To determine whether individual items failed, inspect the failedItems array in
   * the response. The entire request fails, and no related items are created, in the following
   * cases: The specified domain doesn't exist. A reference ID doesn't match any case in the domain.
   * The request contains duplicate case IDs. The content isn't comment content. This operation uses
   * the same IAM action as CreateRelatedItem (cases:CreateRelatedItem). You can use the
   * cases:IsBatchAction condition key in IAM policies to allow or deny batch operations
   * independently from single-case operations. If you provide a value for performedBy.userArn, you
   * must also have DescribeUser permission on the ARN of the user that you provide. Endpoints: See
   * Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchCreateRelatedItemError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchCreateRelatedItem(
    request: Operations.BatchCreateRelatedItemRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchCreateRelatedItemResponse, Operations.BatchCreateRelatedItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/cases:batchCreateRelatedItem"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => casesBatchCreateRelatedItemRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchCreateRelatedItemResponseSchema },
        errorFactory: Operations.BatchCreateRelatedItemError,
      },
      options,
    );
  }

  /**
   * Batch Get Calculated Attribute For Profile
   *
   * @remarks
   * Fetch the possible attribute values given the attribute name.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetCalculatedAttributeForProfileApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetCalculatedAttributeForProfile(
    request: Operations.BatchGetCalculatedAttributeForProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchGetCalculatedAttributeForProfileResponse,
    Operations.BatchGetCalculatedAttributeForProfileApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/calculated-attributes/{CalculatedAttributeName}/batch-get-for-profiles",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CalculatedAttributeName", value: request.calculatedAttributeName, schema: s.string() },
          { name: "DomainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCalculatedAttributesBatchGetForProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetCalculatedAttributeForProfileResponseSchema },
        errorFactory: Operations.BatchGetCalculatedAttributeForProfileApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Case Rule
   *
   * @remarks
   * Gets a batch of case rules. In the Connect Customer admin website, case rules are known as case
   * field conditions. For more information about case field conditions, see Add case field
   * conditions to a case template.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetCaseRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetCaseRule(
    request: Operations.BatchGetCaseRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetCaseRuleResponse, Operations.BatchGetCaseRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/domains/{domainId}/rules-batch"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsRulesBatchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetCaseRuleResponseSchema },
        errorFactory: Operations.BatchGetCaseRuleError,
      },
      options,
    );
  }

  /**
   * Batch Get Field
   *
   * @remarks
   * Returns the description for the list of fields in the request parameters.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetFieldError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetField(
    request: Operations.BatchGetFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetFieldResponse, Operations.BatchGetFieldError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/fields-batch",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsFieldsBatchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetFieldResponseSchema },
        errorFactory: Operations.BatchGetFieldError,
      },
      options,
    );
  }

  /**
   * Batch Get Flow Association
   *
   * @remarks
   * Retrieve the flow associations for the given resources.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetFlowAssociationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetFlowAssociation(
    request: Operations.BatchGetFlowAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetFlowAssociationResponse, Operations.BatchGetFlowAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/flow-associations-batch/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => flowAssociationsBatchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetFlowAssociationResponseSchema },
        errorFactory: Operations.BatchGetFlowAssociationError,
      },
      options,
    );
  }

  /**
   * Batch Get Profile
   *
   * @remarks
   * Get a batch of profiles.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetProfileApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetProfile(
    request: Operations.BatchGetProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetProfileResponse, Operations.BatchGetProfileApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/batch-get-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsBatchGetProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetProfileResponseSchema },
        errorFactory: Operations.BatchGetProfileApiError,
      },
      options,
    );
  }

  /**
   * Batch Put Field Options
   *
   * @remarks
   * Creates and updates a set of field options for a single select field in a Cases domain.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchPutFieldOptionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchPutFieldOptions(
    request: Operations.BatchPutFieldOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchPutFieldOptionsResponse, Operations.BatchPutFieldOptionsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/fields/{fieldId}/options",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "fieldId", value: request.fieldId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsFieldsOptionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchPutFieldOptionsResponseSchema },
        errorFactory: Operations.BatchPutFieldOptionsError,
      },
      options,
    );
  }

  /**
   * Batch Update Case
   *
   * @remarks
   * Updates fields on multiple cases in a single request. All cases must belong to the same domain.
   * Set the title, status, and customer ID through the top-level title, status, and customerId
   * parameters, and set other fields through the fields array. Each case is processed
   * independently. If some cases fail, the remaining cases are still updated. To determine whether
   * individual cases failed, inspect the failedCases array in the response. The entire request
   * fails, and no cases are updated, in the following cases: The specified domain doesn't exist. A
   * reference ID doesn't match any case in the domain. The request contains duplicate case IDs. The
   * request doesn't specify any update. Provide at least one entry in fields, or a title, status,
   * or customerId. A field identifier in fields doesn't resolve to a field in the domain, for
   * example, an unknown field name. A field name contains a pipe (|) or comma (,) character. fields
   * includes title, status, or customerId. This operation uses the same IAM action as UpdateCase
   * (cases:UpdateCase). You can use the cases:IsBatchAction condition key in IAM policies to allow
   * or deny batch operations independently from single-case operations. If you provide a v
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchUpdateCaseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchUpdateCase(
    request: Operations.BatchUpdateCaseRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchUpdateCaseResponse, Operations.BatchUpdateCaseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/cases:batchUpdateCase"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => casesBatchUpdateCaseRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchUpdateCaseResponseSchema },
        errorFactory: Operations.BatchUpdateCaseError,
      },
      options,
    );
  }

  /**
   * Create Attached File
   *
   * @remarks
   * Creates an attached file for a completed voice contact by copying a recording from a source S3
   * URI into Connect Customer managed storage. Use this API to attach voice recordings to contacts
   * for downstream processing such as conversational analytics. The AssociatedResourceArn must be
   * the ARN of a completed voice contact, FileUseCaseType must be set to VOICE_RECORDING, and
   * FileSourceUri must be a valid S3 URI. For example, you can call CreateContact, then
   * CreateAttachedFile, then StartContactConversationalAnalyticsJob to create a contact, attach a
   * recording, and run post-call analytics.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateAttachedFileError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAttachedFile(
    request: Operations.CreateAttachedFileRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAttachedFileResponse, Operations.CreateAttachedFileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/attached-files/{InstanceId}/files"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [{ name: "associatedResourceArn", value: request.associatedResourceArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => attachedFilesFilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAttachedFileResponseSchema },
        errorFactory: Operations.CreateAttachedFileError,
      },
      options,
    );
  }

  /**
   * Create Auth Code
   *
   * @remarks
   * Creates an authorization code for the specified Connect Customer instance. The authorization
   * code can be used to establish a session with scoped permissions defined by the specified scope
   * parameters.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateAuthCodeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAuthCode(
    request: Operations.CreateAuthCodeRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAuthCodeResponse, Operations.CreateAuthCodeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/auth/code/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => authCodeRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createAuthCodeResponseSchema },
        errorFactory: Operations.CreateAuthCodeError,
      },
      options,
    );
  }

  /**
   * Create Push Notification Registration
   *
   * @remarks
   * Creates registration for a device token and a chat contact to receive real-time push
   * notifications. For more information about push notifications, see Set up push notifications in
   * Connect Customer for mobile chat in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePushNotificationRegistrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPushNotificationRegistration(
    request: Operations.CreatePushNotificationRegistrationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreatePushNotificationRegistrationResponse,
    Operations.CreatePushNotificationRegistrationError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/push-notification/{InstanceId}/registrations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => pushNotificationRegistrationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPushNotificationRegistrationResponseSchema },
        errorFactory: Operations.CreatePushNotificationRegistrationError,
      },
      options,
    );
  }

  /**
   * Create Segment Estimate
   *
   * @remarks
   * Creates a segment estimate query.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateSegmentEstimateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSegmentEstimate(
    request: Operations.CreateSegmentEstimateRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSegmentEstimateResponse, Operations.CreateSegmentEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/segment-estimates"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsSegmentEstimatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSegmentEstimateResponseSchema },
        errorFactory: Operations.CreateSegmentEstimateError,
      },
      options,
    );
  }

  /**
   * Create Segment Snapshot
   *
   * @remarks
   * Triggers a job to export a segment to a specified destination.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateSegmentSnapshotError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSegmentSnapshot(
    request: Operations.CreateSegmentSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSegmentSnapshotResponse, Operations.CreateSegmentSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/segments/{SegmentDefinitionName}/snapshots",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "SegmentDefinitionName", value: request.segmentDefinitionName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsSegmentsSnapshotsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSegmentSnapshotResponseSchema },
        errorFactory: Operations.CreateSegmentSnapshotError,
      },
      options,
    );
  }

  /**
   * Create Vocabulary
   *
   * @remarks
   * Creates a custom vocabulary associated with your Connect Customer instance. You can set a
   * custom vocabulary to be your default vocabulary for a given language. Contact Lens for Connect
   * Customer uses the default vocabulary in post-call and real-time contact analysis sessions for
   * that language.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateVocabularyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVocabulary(
    request: Operations.CreateVocabularyRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateVocabularyResponse, Operations.CreateVocabularyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/vocabulary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => vocabularyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createVocabularyResponseSchema },
        errorFactory: Operations.CreateVocabularyError,
      },
      options,
    );
  }

  /**
   * Deactivate Evaluation Form
   *
   * @remarks
   * Deactivates an evaluation form in the specified Connect Customer instance. After a form is
   * deactivated, it is no longer available for users to start new evaluations based on the form.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeactivateEvaluationFormError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deactivateEvaluationForm(
    request: Operations.DeactivateEvaluationFormRequest,
    options?: RequestOptions,
  ): ApiPromise<DeactivateEvaluationFormResponse, Operations.DeactivateEvaluationFormError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/evaluation-forms/{InstanceId}/{EvaluationFormId}/deactivate"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationFormId", value: request.evaluationFormId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluationFormsDeactivateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deactivateEvaluationFormResponseSchema },
        errorFactory: Operations.DeactivateEvaluationFormError,
      },
      options,
    );
  }

  /**
   * Delete Campaign Channel Subtype Config
   *
   * @remarks
   * Deletes the channel subtype config of a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteCampaignChannelSubtypeConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCampaignChannelSubtypeConfig(
    request: Operations.DeleteCampaignChannelSubtypeConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteCampaignChannelSubtypeConfigError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/campaigns/{id}/channel-subtype-config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "channelSubtype", value: request.channelSubtype, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteCampaignChannelSubtypeConfigError,
      },
      options,
    );
  }

  /**
   * Delete Campaign Communication Time
   *
   * @remarks
   * Deletes the communication time config for a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteCampaignCommunicationTimeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCampaignCommunicationTime(
    request: Operations.DeleteCampaignCommunicationTimeRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteCampaignCommunicationTimeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/campaigns/{id}/communication-time",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "config", value: request.config, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteCampaignCommunicationTimeError,
      },
      options,
    );
  }

  /**
   * Delete Campaign Entry Limits
   *
   * @remarks
   * Deletes the entry limits config for a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteCampaignEntryLimitsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCampaignEntryLimits(
    request: Operations.DeleteCampaignEntryLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteCampaignEntryLimitsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}/entry-limits"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteCampaignEntryLimitsError,
      },
      options,
    );
  }

  /**
   * Delete Push Notification Registration
   *
   * @remarks
   * Deletes registration for a device token and a chat contact.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeletePushNotificationRegistrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePushNotificationRegistration(
    request: Operations.DeletePushNotificationRegistrationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeletePushNotificationRegistrationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/push-notification/{InstanceId}/registrations/{RegistrationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "RegistrationId", value: request.registrationId, schema: s.string() },
        ],
        query: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeletePushNotificationRegistrationError,
      },
      options,
    );
  }

  /**
   * Delete Session
   *
   * @remarks
   * Deletes a session for the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSession(
    request: Operations.DeleteSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteSessionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/auth/sessions/{InstanceId}/{SessionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "SessionId", value: request.sessionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteSessionError,
      },
      options,
    );
  }

  /**
   * Delete Vocabulary
   *
   * @remarks
   * Deletes the vocabulary that has the given identifier.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteVocabularyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVocabulary(
    request: Operations.DeleteVocabularyRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteVocabularyResponse, Operations.DeleteVocabularyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/vocabulary-remove/{InstanceId}/{VocabularyId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "VocabularyId", value: request.vocabularyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteVocabularyResponseSchema },
        errorFactory: Operations.DeleteVocabularyError,
      },
      options,
    );
  }

  /**
   * Describe Authentication Profile
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. To request access
   * to this API, contact Amazon Web Services Support. Describes the target authentication profile.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeAuthenticationProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAuthenticationProfile(
    request: Operations.DescribeAuthenticationProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAuthenticationProfileResponse, Operations.DescribeAuthenticationProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/authentication-profiles/{InstanceId}/{AuthenticationProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "AuthenticationProfileId", value: request.authenticationProfileId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAuthenticationProfileResponseSchema },
        errorFactory: Operations.DescribeAuthenticationProfileError,
      },
      options,
    );
  }

  /**
   * Describe User Hierarchy Structure
   *
   * @remarks
   * Describes the hierarchy structure of the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeUserHierarchyStructureError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeUserHierarchyStructure(
    request: Operations.DescribeUserHierarchyStructureRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeUserHierarchyStructureResponse, Operations.DescribeUserHierarchyStructureError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/user-hierarchy-structure/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeUserHierarchyStructureResponseSchema },
        errorFactory: Operations.DescribeUserHierarchyStructureError,
      },
      options,
    );
  }

  /**
   * Describe Vocabulary
   *
   * @remarks
   * Describes the specified vocabulary.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeVocabularyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVocabulary(
    request: Operations.DescribeVocabularyRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeVocabularyResponse, Operations.DescribeVocabularyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/vocabulary/{InstanceId}/{VocabularyId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "VocabularyId", value: request.vocabularyId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeVocabularyResponseSchema },
        errorFactory: Operations.DescribeVocabularyError,
      },
      options,
    );
  }

  /**
   * Detect Profile Object Type
   *
   * @remarks
   * The process of detecting profile object type mapping by using given objects.
   *
   * @returns Success
   *
   * @throws {@link Operations.DetectProfileObjectTypeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detectProfileObjectType(
    request: Operations.DetectProfileObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<DetectProfileObjectTypeResponse, Operations.DetectProfileObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/detect/object-types"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsDetectObjectTypesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: detectProfileObjectTypeResponseSchema },
        errorFactory: Operations.DetectProfileObjectTypeError,
      },
      options,
    );
  }

  /**
   * Disassociate Approved Origin
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Revokes access to
   * integrated applications from Connect Customer.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateApprovedOriginError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateApprovedOrigin(
    request: Operations.DisassociateApprovedOriginRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateApprovedOriginError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/approved-origin"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "origin", value: request.origin, schema: s.string() },
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateApprovedOriginError,
      },
      options,
    );
  }

  /**
   * Disassociate Bot
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Revokes
   * authorization from the specified instance to access the specified Amazon Lex or Amazon Lex V2
   * bot.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateBotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateBot(
    request: Operations.DisassociateBotRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateBotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/bot"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceBotRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateBotError,
      },
      options,
    );
  }

  /**
   * Disassociate Email Address Alias
   *
   * @remarks
   * Removes the alias association between two email addresses in an Connect Customer instance.
   * After disassociation, emails sent to the former alias email address are no longer forwarded to
   * the primary email address. Both email addresses continue to exist independently and can receive
   * emails directly. Use cases Following are common uses cases for this API: Department separation:
   * Remove alias relationships when splitting a consolidated support queue back into separate
   * department-specific queues. Email address retirement: Cleanly remove forwarding relationships
   * before decommissioning old email addresses. Organizational restructuring: Reconfigure email
   * routing when business processes change and aliases are no longer needed. Important things to
   * know Concurrent operations: This API uses distributed locking, so concurrent operations on the
   * same email addresses may be temporarily blocked. Emails sent to the former alias address are
   * still delivered directly to that address if it exists. You do not need to delete the email
   * addresses after disassociation. Both addresses remain active independently. After a successful
   * disassociation, you can immediately create a new alias relationship with the sa
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateEmailAddressAliasError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateEmailAddressAlias(
    request: Operations.DisassociateEmailAddressAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DisassociateEmailAddressAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/email-addresses/{InstanceId}/{EmailAddressId}/disassociate-alias",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "EmailAddressId", value: request.emailAddressId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => emailAddressesDisassociateAliasRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DisassociateEmailAddressAliasError,
      },
      options,
    );
  }

  /**
   * Disassociate Hours Of Operations
   *
   * @remarks
   * Disassociates a set of hours of operations with another hours of operation. For more
   * information about inheriting overrides from parent hours of operation, see Hours of operation
   * overrides in the Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateHoursOfOperationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateHoursOfOperations(
    request: Operations.DisassociateHoursOfOperationsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateHoursOfOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/hours-of-operations/{InstanceId}/{HoursOfOperationId}/disassociate-hours",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => hoursOfOperationsDisassociateHoursRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateHoursOfOperationsError,
      },
      options,
    );
  }

  /**
   * Disassociate Lambda Function
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Remove the Lambda
   * function from the dropdown options available in the relevant flow blocks.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateLambdaFunctionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateLambdaFunction(
    request: Operations.DisassociateLambdaFunctionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateLambdaFunctionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/lambda-function"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "functionArn", value: request.functionArn, schema: s.string() },
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateLambdaFunctionError,
      },
      options,
    );
  }

  /**
   * Disassociate Lex Bot
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Revokes
   * authorization from the specified instance to access the specified Amazon Lex bot.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateLexBotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateLexBot(
    request: Operations.DisassociateLexBotRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateLexBotError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/lex-bot"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "botName", value: request.botName, schema: s.string() },
          { name: "lexRegion", value: request.lexRegion, schema: s.string() },
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateLexBotError,
      },
      options,
    );
  }

  /**
   * Disassociate Queue Email Addresses
   *
   * @remarks
   * Removes the association between a set of email addresses and a queue. After disassociation,
   * agents will no longer be able to select these email addresses as "From" addresses when replying
   * to inbound email contacts or initiating outbound email contacts in this queue. Important things
   * to know Agents will no longer see these email addresses in their "From" address selection
   * options for this queue. The email addresses themselves are not deleted from the instance, only
   * their availability for agent selection in this queue is removed. Changes take effect
   * immediately and will affect the agent experience in the Contact Control Panel (CCP).
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateQueueEmailAddressesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateQueueEmailAddresses(
    request: Operations.DisassociateQueueEmailAddressesRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateQueueEmailAddressesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/disassociate-email-addresses"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queuesDisassociateEmailAddressesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateQueueEmailAddressesError,
      },
      options,
    );
  }

  /**
   * Disassociate Queue Quick Connects
   *
   * @remarks
   * Disassociates a set of quick connects from a queue.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateQueueQuickConnectsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateQueueQuickConnects(
    request: Operations.DisassociateQueueQuickConnectsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateQueueQuickConnectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/disassociate-quick-connects"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queuesDisassociateQuickConnectsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateQueueQuickConnectsError,
      },
      options,
    );
  }

  /**
   * Disassociate Routing Profile Queues
   *
   * @remarks
   * Disassociates a set of queues from a routing profile. Up to 10 queue references can be
   * disassociated in a single API call. More than 10 queue references results in a single call
   * results in an InvalidParameterException.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateRoutingProfileQueuesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateRoutingProfileQueues(
    request: Operations.DisassociateRoutingProfileQueuesRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateRoutingProfileQueuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/routing-profiles/{InstanceId}/{RoutingProfileId}/disassociate-queues",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "RoutingProfileId", value: request.routingProfileId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => routingProfilesDisassociateQueuesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateRoutingProfileQueuesError,
      },
      options,
    );
  }

  /**
   * Disassociate Security Key
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Deletes the
   * specified security key.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateSecurityKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateSecurityKey(
    request: Operations.DisassociateSecurityKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateSecurityKeyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/security-key/{AssociationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "AssociationId", value: request.associationId, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateSecurityKeyError,
      },
      options,
    );
  }

  /**
   * Disassociate Security Profiles
   *
   * @remarks
   * Disassociates a security profile attached to a Q in Connect AI Agent Entity in an Amazon
   * Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateSecurityProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateSecurityProfiles(
    request: Operations.DisassociateSecurityProfilesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateSecurityProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/disassociate-security-profiles/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disassociateSecurityProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateSecurityProfilesError,
      },
      options,
    );
  }

  /**
   * Disassociate User Proficiencies
   *
   * @remarks
   * Disassociates a set of proficiencies from a user.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateUserProficienciesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateUserProficiencies(
    request: Operations.DisassociateUserProficienciesRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DisassociateUserProficienciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/disassociate-proficiencies"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "UserId", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersDisassociateProficienciesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DisassociateUserProficienciesError,
      },
      options,
    );
  }

  /**
   * Disassociate Workspace
   *
   * @remarks
   * Removes the association between a workspace and one or more users or routing profiles.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateWorkspaceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateWorkspace(
    request: Operations.DisassociateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<DisassociateWorkspaceResponse, Operations.DisassociateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{InstanceId}/{WorkspaceId}/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "WorkspaceId", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disassociateWorkspaceResponseSchema },
        errorFactory: Operations.DisassociateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Evaluate Session
   *
   * @remarks
   * Evaluates a specified session based on audio data accumulated during a streaming Amazon Connect
   * Voice ID call.
   *
   * @returns Success
   *
   * @throws {@link Operations.EvaluateSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  evaluateSession(
    request: Operations.EvaluateSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.EvaluateSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#EvaluateSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonConnectServiceOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.EvaluateSessionError,
      },
      options,
    );
  }

  /**
   * Get Campaign State
   *
   * @remarks
   * Get state of a campaign for the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCampaignStateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCampaignState(
    request: Operations.GetCampaignStateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCampaignStateResponse, Operations.GetCampaignStateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns/{id}/state"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCampaignStateResponseSchema },
        errorFactory: Operations.GetCampaignStateError,
      },
      options,
    );
  }

  /**
   * Get Campaign State
   *
   * @remarks
   * Get state of a campaign for the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCampaignState1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCampaignState1(
    request: Operations.GetCampaignState1Request,
    options?: RequestOptions,
  ): ApiPromise<GetCampaignStateResponse, Operations.GetCampaignState1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}/state"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCampaignStateResponseSchema },
        errorFactory: Operations.GetCampaignState1Error,
      },
      options,
    );
  }

  /**
   * Get Campaign State Batch
   *
   * @remarks
   * Get state of campaigns for the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCampaignStateBatchError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCampaignStateBatch(
    request: Operations.GetCampaignStateBatchRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetCampaignStateBatchResponse, Operations.GetCampaignStateBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns-state"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => campaignsStateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCampaignStateBatchResponseSchema },
        errorFactory: Operations.GetCampaignStateBatchError,
      },
      options,
    );
  }

  /**
   * Get Campaign State Batch
   *
   * @remarks
   * Get state of campaigns for the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCampaignStateBatch1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCampaignStateBatch1(
    request: Operations.GetCampaignStateBatch1Request = {},
    options?: RequestOptions,
  ): ApiPromise<GetCampaignStateBatchResponse, Operations.GetCampaignStateBatch1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns-state"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsStateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCampaignStateBatchResponseSchema },
        errorFactory: Operations.GetCampaignStateBatch1Error,
      },
      options,
    );
  }

  /**
   * Get Case Audit Events
   *
   * @remarks
   * Returns the audit history about a specific case if it exists.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCaseAuditEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCaseAuditEvents(
    request: Operations.GetCaseAuditEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCaseAuditEventsResponse, Operations.GetCaseAuditEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases/{caseId}/audit-history",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "caseId", value: request.caseId, schema: s.string() },
          { name: "domainId", value: request.domainId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCasesAuditHistoryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCaseAuditEventsResponseSchema },
        errorFactory: Operations.GetCaseAuditEventsError,
      },
      options,
    );
  }

  /**
   * Get Case Event Configuration
   *
   * @remarks
   * Returns the case event publishing configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCaseEventConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCaseEventConfiguration(
    request: Operations.GetCaseEventConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCaseEventConfigurationResponse, Operations.GetCaseEventConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/case-event-configuration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCaseEventConfigurationResponseSchema },
        errorFactory: Operations.GetCaseEventConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Cross Region Routing
   *
   * @remarks
   * Retrieves the current cross-region routing configuration for an Amazon Connect Global
   * Resiliency instance enabled for global routing. This operation returns whether cross-region
   * routing is currently enabled or disabled (isolated) for the instance. This operation is
   * available only for Amazon Connect Global Resiliency instances enabled for global routing.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCrossRegionRoutingError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCrossRegionRouting(
    request: Operations.GetCrossRegionRoutingRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCrossRegionRoutingResponse, Operations.GetCrossRegionRoutingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/cross-region-routing/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCrossRegionRoutingResponseSchema },
        errorFactory: Operations.GetCrossRegionRoutingError,
      },
      options,
    );
  }

  /**
   * Get Effective Hours Of Operations
   *
   * @remarks
   * Get the hours of operations with the effective override applied.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEffectiveHoursOfOperationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEffectiveHoursOfOperations(
    request: Operations.GetEffectiveHoursOfOperationsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEffectiveHoursOfOperationsResponse, Operations.GetEffectiveHoursOfOperationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/effective-hours-of-operations/{InstanceId}/{HoursOfOperationId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
        ],
        query: [
          { name: "fromDate", value: request.fromDate, schema: s.string() },
          { name: "toDate", value: request.toDate, schema: s.string() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEffectiveHoursOfOperationsResponseSchema },
        errorFactory: Operations.GetEffectiveHoursOfOperationsError,
      },
      options,
    );
  }

  /**
   * Get Evaluation Form Validation
   *
   * @remarks
   * Retrieves the status and results of a validation process started by
   * StartEvaluationFormValidation. Returns the current execution status (IN_PROGRESS, COMPLETED, or
   * FAILED), the validated form version, and when completed, a list of findings that identify
   * structural issues and quality improvements for the evaluation form, and may include suggested
   * fixes. If the validation failed, a reason is provided indicating the cause of the failure.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEvaluationFormValidationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEvaluationFormValidation(
    request: Operations.GetEvaluationFormValidationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEvaluationFormValidationResponse, Operations.GetEvaluationFormValidationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/evaluation-forms/{InstanceId}/{EvaluationFormId}/validation-results",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationFormId", value: request.evaluationFormId, schema: s.string() },
        ],
        query: [{ name: "version", value: request.version, schema: s.optional(s.int()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEvaluationFormValidationResponseSchema },
        errorFactory: Operations.GetEvaluationFormValidationError,
      },
      options,
    );
  }

  /**
   * Get Matches
   *
   * @remarks
   * Before calling this API, use CreateDomain or UpdateDomain to enable identity resolution: set
   * Matching to true. GetMatches returns potentially matching profiles, based on the results of the
   * latest run of a machine learning process. The process of matching duplicate profiles. If
   * Matching = true, Amazon Connect Customer Profiles starts a weekly batch process called Identity
   * Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by
   * default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. After
   * the Identity Resolution Job completes, use the GetMatches API to return and review the results.
   * Or, if you have configured ExportingConfig in the MatchingRequest, you can download the results
   * from S3. Amazon Connect uses the following profile attributes to identify matches: PhoneNumber
   * HomePhoneNumber BusinessPhoneNumber MobilePhoneNumber EmailAddress PersonalEmailAddress
   * BusinessEmailAddress FullName For example, two or more profiles—with spelling mistakes such as
   * John Doe and Jhn Doe, or different casing email addresses such as JOHN_DOE@ANYCOMPANY.COM and
   * johndoe@anycompany.com, or different phone number formats such as 555-010-
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMatchesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMatches(
    request: Operations.GetMatchesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMatchesResponse, Operations.GetMatchesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/matches"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMatchesResponseSchema },
        errorFactory: Operations.GetMatchesError,
      },
      options,
    );
  }

  /**
   * Get Merge Cases Status
   *
   * @remarks
   * Returns the merge status of a case. Use this operation to track a merge that you started with
   * StartMergeCases, or to check whether a case is part of a merge before you modify it. The
   * operation returns the following, depending on the case: For the primary case or the secondary
   * case of a merge that is running, it returns IN_PROGRESS. For a case that was merged into
   * another case as the secondary case, it returns COMPLETED. For any other case, it returns a
   * ResourceNotFoundException. This includes the primary case after its merge finishes. Endpoints:
   * See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMergeCasesStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMergeCasesStatus(
    request: Operations.GetMergeCasesStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMergeCasesStatusResponse, Operations.GetMergeCasesStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases/{caseId}/merge-status",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "caseId", value: request.caseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMergeCasesStatusResponseSchema },
        errorFactory: Operations.GetMergeCasesStatusError,
      },
      options,
    );
  }

  /**
   * Get Object Type Attribute Statistics
   *
   * @remarks
   * The GetObjectTypeAttributeValues API delivers statistical insights about attributes within a
   * specific object type, but is exclusively available for domains with data store enabled. This
   * API performs daily calculations to provide statistical information about your attribute values,
   * helping you understand patterns and trends in your data. The statistical calculations are
   * performed once per day, providing a consistent snapshot of your attribute data characteristics.
   * You'll receive null values in two scenarios: During the first period after enabling data vault
   * (unless a calculation cycle occurs, which happens once daily). For attributes that don't
   * contain numeric values.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetObjectTypeAttributeStatisticsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getObjectTypeAttributeStatistics(
    request: Operations.GetObjectTypeAttributeStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetObjectTypeAttributeStatisticsResponse, Operations.GetObjectTypeAttributeStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/object-types/{ObjectTypeName}/attributes/{AttributeName}/statistics",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "ObjectTypeName", value: request.objectTypeName, schema: s.string() },
          { name: "AttributeName", value: request.attributeName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getObjectTypeAttributeStatisticsResponseSchema },
        errorFactory: Operations.GetObjectTypeAttributeStatisticsError,
      },
      options,
    );
  }

  /**
   * Get Profile History Record
   *
   * @remarks
   * Returns a history record for a specific profile, for a specific domain.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetProfileHistoryRecordError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProfileHistoryRecord(
    request: Operations.GetProfileHistoryRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<GetProfileHistoryRecordResponse, Operations.GetProfileHistoryRecordError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/profiles/{ProfileId}/history-records/{Id}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "ProfileId", value: request.profileId, schema: s.string() },
          { name: "Id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getProfileHistoryRecordResponseSchema },
        errorFactory: Operations.GetProfileHistoryRecordError,
      },
      options,
    );
  }

  /**
   * Get Profile Recommendations
   *
   * @remarks
   * Fetches the recommendations for a profile in the input Customer Profiles domain. Fetches all
   * the profile recommendations
   *
   * @returns Success
   *
   * @throws {@link Operations.GetProfileRecommendationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProfileRecommendations(
    request: Operations.GetProfileRecommendationsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetProfileRecommendationsResponse, Operations.GetProfileRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/{ProfileId}/recommendations"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "ProfileId", value: request.profileId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesRecommendationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getProfileRecommendationsResponseSchema },
        errorFactory: Operations.GetProfileRecommendationsError,
      },
      options,
    );
  }

  /**
   * Get Prompt File
   *
   * @remarks
   * Gets the prompt file.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPromptFileError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPromptFile(
    request: Operations.GetPromptFileRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPromptFileResponse, Operations.GetPromptFileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prompts/{InstanceId}/{PromptId}/file"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "PromptId", value: request.promptId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPromptFileResponseSchema },
        errorFactory: Operations.GetPromptFileError,
      },
      options,
    );
  }

  /**
   * Get Segment Estimate
   *
   * @remarks
   * Gets the result of a segment estimate query.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSegmentEstimateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSegmentEstimate(
    request: Operations.GetSegmentEstimateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSegmentEstimateResponse, Operations.GetSegmentEstimateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/segment-estimates/{EstimateId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "EstimateId", value: request.estimateId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSegmentEstimateResponseSchema },
        errorFactory: Operations.GetSegmentEstimateError,
      },
      options,
    );
  }

  /**
   * Get Segment Membership
   *
   * @remarks
   * Determines if the given profiles are within a segment.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSegmentMembershipError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSegmentMembership(
    request: Operations.GetSegmentMembershipRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSegmentMembershipResponse, Operations.GetSegmentMembershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/segments/{SegmentDefinitionName}/membership",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "SegmentDefinitionName", value: request.segmentDefinitionName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsSegmentsMembershipRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getSegmentMembershipResponseSchema },
        errorFactory: Operations.GetSegmentMembershipError,
      },
      options,
    );
  }

  /**
   * Get Segment Snapshot
   *
   * @remarks
   * Retrieve the latest status of a segment snapshot.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSegmentSnapshotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSegmentSnapshot(
    request: Operations.GetSegmentSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSegmentSnapshotResponse, Operations.GetSegmentSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/segments/{SegmentDefinitionName}/snapshots/{SnapshotId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "SegmentDefinitionName", value: request.segmentDefinitionName, schema: s.string() },
          { name: "SnapshotId", value: request.snapshotId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSegmentSnapshotResponseSchema },
        errorFactory: Operations.GetSegmentSnapshotError,
      },
      options,
    );
  }

  /**
   * Get Similar Profiles
   *
   * @remarks
   * Returns a set of profiles that belong to the same matching group using the matchId or
   * profileId. You can also specify the type of matching that you want for finding similar profiles
   * using either RULE_BASED_MATCHING or ML_BASED_MATCHING.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSimilarProfilesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSimilarProfiles(
    request: Operations.GetSimilarProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSimilarProfilesResponse, Operations.GetSimilarProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/matches"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsMatchesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getSimilarProfilesResponseSchema },
        errorFactory: Operations.GetSimilarProfilesError,
      },
      options,
    );
  }

  /**
   * Get Test Case Execution Summary
   *
   * @remarks
   * Retrieves an overview of a test execution that includes the status of the execution, start and
   * end time, and observation summary.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTestCaseExecutionSummaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTestCaseExecutionSummary(
    request: Operations.GetTestCaseExecutionSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTestCaseExecutionSummaryResponse, Operations.GetTestCaseExecutionSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/test-cases/{InstanceId}/{TestCaseId}/{TestCaseExecutionId}/summary",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "TestCaseId", value: request.testCaseId, schema: s.string() },
          { name: "TestCaseExecutionId", value: request.testCaseExecutionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTestCaseExecutionSummaryResponseSchema },
        errorFactory: Operations.GetTestCaseExecutionSummaryError,
      },
      options,
    );
  }

  /**
   * Get Traffic Distribution
   *
   * @remarks
   * Retrieves the current traffic distribution for a given traffic distribution group.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTrafficDistributionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTrafficDistribution(
    request: Operations.GetTrafficDistributionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTrafficDistributionResponse, Operations.GetTrafficDistributionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/traffic-distribution/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTrafficDistributionResponseSchema },
        errorFactory: Operations.GetTrafficDistributionError,
      },
      options,
    );
  }

  /**
   * Get Upload Job Path
   *
   * @remarks
   * This API retrieves the pre-signed URL and client token for uploading the file associated with
   * the upload job.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetUploadJobPathError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUploadJobPath(
    request: Operations.GetUploadJobPathRequest,
    options?: RequestOptions,
  ): ApiPromise<GetUploadJobPathResponse, Operations.GetUploadJobPathError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/upload-jobs/{JobId}/path"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "JobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getUploadJobPathResponseSchema },
        errorFactory: Operations.GetUploadJobPathError,
      },
      options,
    );
  }

  /**
   * Get Workflow Steps
   *
   * @remarks
   * Get granular list of steps in workflow.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetWorkflowStepsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkflowSteps(
    request: Operations.GetWorkflowStepsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWorkflowStepsResponse, Operations.GetWorkflowStepsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/workflows/{WorkflowId}/steps"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "WorkflowId", value: request.workflowId, schema: s.string() },
        ],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWorkflowStepsResponseSchema },
        errorFactory: Operations.GetWorkflowStepsError,
      },
      options,
    );
  }

  /**
   * List Analytics Data Lake Data Sets
   *
   * @remarks
   * Lists the data lake datasets available to associate with for a given Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAnalyticsDataLakeDataSetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAnalyticsDataLakeDataSets(
    request: Operations.ListAnalyticsDataLakeDataSetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAnalyticsDataLakeDataSetsResponse, Operations.ListAnalyticsDataLakeDataSetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/analytics-data/instance/{InstanceId}/datasets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAnalyticsDataLakeDataSetsResponseSchema },
        errorFactory: Operations.ListAnalyticsDataLakeDataSetsError,
      },
      options,
    );
  }

  /**
   * List Approved Origins
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Returns a
   * paginated list of all approved origins associated with the instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListApprovedOriginsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listApprovedOrigins(
    request: Operations.ListApprovedOriginsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListApprovedOriginsResponse, Operations.ListApprovedOriginsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/approved-origins"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listApprovedOriginsResponseSchema },
        errorFactory: Operations.ListApprovedOriginsError,
      },
      options,
    );
  }

  /**
   * List Authentication Profiles
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. To request access
   * to this API, contact Amazon Web Services Support. Provides summary information about the
   * authentication profiles in a specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAuthenticationProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAuthenticationProfiles(
    request: Operations.ListAuthenticationProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAuthenticationProfilesResponse, Operations.ListAuthenticationProfilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/authentication-profiles-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAuthenticationProfilesResponseSchema },
        errorFactory: Operations.ListAuthenticationProfilesError,
      },
      options,
    );
  }

  /**
   * List Bots
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. For the specified
   * version of Amazon Lex, returns a paginated list of all the Amazon Lex bots currently associated
   * with the instance. Use this API to return both Amazon Lex V1 and V2 bots.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBotsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBots(
    request: Operations.ListBotsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListBotsResponse, Operations.ListBotsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/bots"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "lexVersion", value: request.lexVersion, schema: lexVersionSchema },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBotsResponseSchema },
        errorFactory: Operations.ListBotsError,
      },
      options,
    );
  }

  /**
   * List Campaigns
   *
   * @remarks
   * Provides summary information about the campaigns under the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCampaignsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCampaigns(
    request: Operations.ListCampaignsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCampaignsResponse, Operations.ListCampaignsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns-summary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => campaignsSummaryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCampaignsResponseSchema },
        errorFactory: Operations.ListCampaignsError,
      },
      options,
    );
  }

  /**
   * List Campaigns
   *
   * @remarks
   * Provides summary information about the campaigns under the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCampaigns1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCampaigns1(
    request: Operations.ListCampaigns1Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListCampaignsResponse, Operations.ListCampaigns1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns-summary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsSummaryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCampaignsResponseSchema },
        errorFactory: Operations.ListCampaigns1Error,
      },
      options,
    );
  }

  /**
   * List Case Rules
   *
   * @remarks
   * Lists all case rules in a Cases domain. In the Connect Customer admin website, case rules are
   * known as case field conditions. For more information about case field conditions, see Add case
   * field conditions to a case template.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCaseRulesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCaseRules(
    request: Operations.ListCaseRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListCaseRulesResponse, Operations.ListCaseRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/domains/{domainId}/rules-list/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCaseRulesResponseSchema },
        errorFactory: Operations.ListCaseRulesError,
      },
      options,
    );
  }

  /**
   * List Cases For Contact
   *
   * @remarks
   * Lists cases for a given contact.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCasesForContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCasesForContact(
    request: Operations.ListCasesForContactRequest,
    options?: RequestOptions,
  ): ApiPromise<ListCasesForContactResponse, Operations.ListCasesForContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/list-cases-for-contact",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsListCasesForContactRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCasesForContactResponseSchema },
        errorFactory: Operations.ListCasesForContactError,
      },
      options,
    );
  }

  /**
   * List Child Hours Of Operations
   *
   * @remarks
   * Provides information about the child hours of operations for the specified parent hours of
   * operation. For more information about child hours of operations, see Link overrides from
   * different hours of operation in the Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListChildHoursOfOperationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listChildHoursOfOperations(
    request: Operations.ListChildHoursOfOperationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListChildHoursOfOperationsResponse, Operations.ListChildHoursOfOperationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/hours-of-operations/{InstanceId}/{HoursOfOperationId}/hours"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listChildHoursOfOperationsResponseSchema },
        errorFactory: Operations.ListChildHoursOfOperationsError,
      },
      options,
    );
  }

  /**
   * List Contact Flow Aliases
   *
   * @remarks
   * Lists the aliases associated with a flow, including the version that each alias points to.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListContactFlowAliasesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContactFlowAliases(
    request: Operations.ListContactFlowAliasesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListContactFlowAliasesResponse, Operations.ListContactFlowAliasesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}/{ContactFlowId}/aliases"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowId", value: request.contactFlowId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listContactFlowAliasesResponseSchema },
        errorFactory: Operations.ListContactFlowAliasesError,
      },
      options,
    );
  }

  /**
   * List Contact Flow Module Aliases
   *
   * @remarks
   * Lists all aliases associated with a contact flow module, showing their current version mappings
   * and metadata.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListContactFlowModuleAliasesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContactFlowModuleAliases(
    request: Operations.ListContactFlowModuleAliasesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListContactFlowModuleAliasesResponse, Operations.ListContactFlowModuleAliasesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/aliases",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowModuleId", value: request.contactFlowModuleId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listContactFlowModuleAliasesResponseSchema },
        errorFactory: Operations.ListContactFlowModuleAliasesError,
      },
      options,
    );
  }

  /**
   * List Contact Flow Modules
   *
   * @remarks
   * Provides information about the flow modules for the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListContactFlowModulesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContactFlowModules(
    request: Operations.ListContactFlowModulesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListContactFlowModulesResponse, Operations.ListContactFlowModulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact-flow-modules-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "state",
            value: request.state,
            schema: s.optional(s.lazy(() => stateListContactFlowModulesSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listContactFlowModulesResponseSchema },
        errorFactory: Operations.ListContactFlowModulesError,
      },
      options,
    );
  }

  /**
   * List Default Vocabularies
   *
   * @remarks
   * Lists the default vocabularies for the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDefaultVocabulariesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDefaultVocabularies(
    request: Operations.ListDefaultVocabulariesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDefaultVocabulariesResponse, Operations.ListDefaultVocabulariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/default-vocabulary-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => defaultVocabularySummaryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDefaultVocabulariesResponseSchema },
        errorFactory: Operations.ListDefaultVocabulariesError,
      },
      options,
    );
  }

  /**
   * List Entity Security Profiles
   *
   * @remarks
   * Lists all security profiles attached to a Q in Connect AIAgent Entity in an Amazon Connect
   * instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEntitySecurityProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEntitySecurityProfiles(
    request: Operations.ListEntitySecurityProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEntitySecurityProfilesResponse, Operations.ListEntitySecurityProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/entity-security-profiles-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => entitySecurityProfilesSummaryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listEntitySecurityProfilesResponseSchema },
        errorFactory: Operations.ListEntitySecurityProfilesError,
      },
      options,
    );
  }

  /**
   * List Evaluation Form AIVersions
   *
   * @remarks
   * Lists the available AI versions for evaluation forms in the specified Connect Customer
   * instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEvaluationFormAiVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEvaluationFormAiVersions(
    request: Operations.ListEvaluationFormAiVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEvaluationFormAiVersionsResponse, Operations.ListEvaluationFormAiVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instances/{InstanceId}/evaluation-form-ai-versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          {
            name: "contactInteractionType",
            value: request.contactInteractionType,
            schema: contactInteractionTypeListEvaluationFormAiVersionsSchema,
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEvaluationFormAiVersionsResponseSchema },
        errorFactory: Operations.ListEvaluationFormAiVersionsError,
      },
      options,
    );
  }

  /**
   * List Field Options
   *
   * @remarks
   * Lists all of the field options for a field identifier in the domain.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFieldOptionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFieldOptions(
    request: Operations.ListFieldOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFieldOptionsResponse, Operations.ListFieldOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/fields/{fieldId}/options-list",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "fieldId", value: request.fieldId, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "values", value: request.values, schema: s.optional(s.array(s.string())) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFieldOptionsResponseSchema },
        errorFactory: Operations.ListFieldOptionsError,
      },
      options,
    );
  }

  /**
   * List Fields
   *
   * @remarks
   * Lists all fields in a Cases domain.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFieldsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFields(
    request: Operations.ListFieldsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFieldsResponse, Operations.ListFieldsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/domains/{domainId}/fields-list"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFieldsResponseSchema },
        errorFactory: Operations.ListFieldsError,
      },
      options,
    );
  }

  /**
   * List Flow Associations
   *
   * @remarks
   * List the flow association based on the filters.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFlowAssociationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFlowAssociations(
    request: Operations.ListFlowAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFlowAssociationsResponse, Operations.ListFlowAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/flow-associations-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          {
            name: "ResourceType",
            value: request.resourceType,
            schema: s.optional(s.lazy(() => resourceTypeListFlowAssociationsSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFlowAssociationsResponseSchema },
        errorFactory: Operations.ListFlowAssociationsError,
      },
      options,
    );
  }

  /**
   * List Instance Storage Configs
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Returns a
   * paginated list of storage configs for the identified instance and resource type.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListInstanceStorageConfigsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstanceStorageConfigs(
    request: Operations.ListInstanceStorageConfigsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInstanceStorageConfigsResponse, Operations.ListInstanceStorageConfigsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/storage-configs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          {
            name: "resourceType",
            value: request.resourceType,
            schema: resourceTypeListInstanceStorageConfigsSchema,
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInstanceStorageConfigsResponseSchema },
        errorFactory: Operations.ListInstanceStorageConfigsError,
      },
      options,
    );
  }

  /**
   * List Lambda Functions
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Returns a
   * paginated list of all Lambda functions that display in the dropdown options in the relevant
   * flow blocks.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLambdaFunctionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLambdaFunctions(
    request: Operations.ListLambdaFunctionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListLambdaFunctionsResponse, Operations.ListLambdaFunctionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/lambda-functions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listLambdaFunctionsResponseSchema },
        errorFactory: Operations.ListLambdaFunctionsError,
      },
      options,
    );
  }

  /**
   * List Layouts
   *
   * @remarks
   * Lists all layouts in the given cases domain. Each list item is a condensed summary object of
   * the layout.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLayoutsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLayouts(
    request: Operations.ListLayoutsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListLayoutsResponse, Operations.ListLayoutsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/layouts-list",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listLayoutsResponseSchema },
        errorFactory: Operations.ListLayoutsError,
      },
      options,
    );
  }

  /**
   * List Lex Bots
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Returns a
   * paginated list of all the Amazon Lex V1 bots currently associated with the instance. To return
   * both Amazon Lex V1 and V2 bots, use the ListBots API.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLexBotsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLexBots(
    request: Operations.ListLexBotsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListLexBotsResponse, Operations.ListLexBotsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/lex-bots"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listLexBotsResponseSchema },
        errorFactory: Operations.ListLexBotsError,
      },
      options,
    );
  }

  /**
   * List Phone Numbers
   *
   * @remarks
   * Provides information about the phone numbers for the specified Connect Customer instance. For
   * more information about phone numbers, see Set Up Phone Numbers for Your Contact Center in the
   * Connect Customer Administrator Guide. We recommend using ListPhoneNumbersV2 to return phone
   * number types. ListPhoneNumbers doesn't support number types UIFN, SHARED, THIRD_PARTY_TF, and
   * THIRD_PARTY_DID. While it returns numbers of those types, it incorrectly lists them as
   * TOLL_FREE or DID. The phone number Arn value that is returned from each of the items in the
   * PhoneNumberSummaryList cannot be used to tag phone number resources. It will fail with a
   * ResourceNotFoundException. Instead, use the ListPhoneNumbersV2 API. It returns the new phone
   * number ARN that can be used to tag phone number resources.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPhoneNumbersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPhoneNumbers(
    request: Operations.ListPhoneNumbersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPhoneNumbersResponse, Operations.ListPhoneNumbersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/phone-numbers-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          {
            name: "phoneNumberTypes",
            value: request.phoneNumberTypes,
            schema: s.optional(s.array(s.lazy(() => phoneNumberTypeListPhoneNumbersSchema))),
          },
          {
            name: "phoneNumberCountryCodes",
            value: request.phoneNumberCountryCodes,
            schema: s.optional(s.array(s.lazy(() => phoneNumberCountryCodeListPhoneNumbersSchema))),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPhoneNumbersResponseSchema },
        errorFactory: Operations.ListPhoneNumbersError,
      },
      options,
    );
  }

  /**
   * List Prompts
   *
   * @remarks
   * Provides information about the prompts for the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPromptsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPrompts(
    request: Operations.ListPromptsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPromptsResponse, Operations.ListPromptsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prompts-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPromptsResponseSchema },
        errorFactory: Operations.ListPromptsError,
      },
      options,
    );
  }

  /**
   * List Queues
   *
   * @remarks
   * Provides information about the queues for the specified Connect Customer instance. If you do
   * not specify a QueueTypes parameter, both standard and agent queues are returned. This might
   * cause an unexpected truncation of results if you have more than 1000 agents and you limit the
   * number of results of the API call in code. For more information about queues, see Queues:
   * Standard and Agent in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListQueuesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listQueues(
    request: Operations.ListQueuesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQueuesResponse, Operations.ListQueuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/queues-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          {
            name: "queueTypes",
            value: request.queueTypes,
            schema: s.optional(s.array(s.lazy(() => queueTypeListQueuesSchema))),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQueuesResponseSchema },
        errorFactory: Operations.ListQueuesError,
      },
      options,
    );
  }

  /**
   * List Realtime Contact Analysis Segments
   *
   * @remarks
   * Provides a list of analysis segments for a real-time analysis session for voice. Voice data is
   * retained for 24 hours. You must invoke this API during that time.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRealtimeContactAnalysisSegmentsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRealtimeContactAnalysisSegments(
    request: Operations.ListRealtimeContactAnalysisSegmentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListRealtimeContactAnalysisSegmentsResponse,
    Operations.ListRealtimeContactAnalysisSegmentsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiaryAmazonConnectServiceOperationsApi(
          "/realtime-contact-analysis/analysis-segments",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => realtimeContactAnalysisAnalysisSegmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listRealtimeContactAnalysisSegmentsResponseSchema },
        errorFactory: Operations.ListRealtimeContactAnalysisSegmentsError,
      },
      options,
    );
  }

  /**
   * List Recommender Recipes
   *
   * @remarks
   * Returns a list of available recommender recipes that can be used to create recommenders.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRecommenderRecipesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRecommenderRecipes(
    request: Operations.ListRecommenderRecipesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRecommenderRecipesResponse, Operations.ListRecommenderRecipesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/recommender-recipes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRecommenderRecipesResponseSchema },
        errorFactory: Operations.ListRecommenderRecipesError,
      },
      options,
    );
  }

  /**
   * List Replication Findings
   *
   * @remarks
   * Lists replication findings for resources of a specified resource type in a specified Connect
   * Customer instance. A replication finding describes a single resource whose replication to one
   * or more Regions is incomplete or has encountered an error. Results are returned in pages. This
   * operation is available only for instances that are set up for Global Resiliency.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListReplicationFindingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listReplicationFindings(
    request: Operations.ListReplicationFindingsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListReplicationFindingsResponse, Operations.ListReplicationFindingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/replication-findings/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "resourceType", value: request.resourceType, schema: s.string() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listReplicationFindingsResponseSchema },
        errorFactory: Operations.ListReplicationFindingsError,
      },
      options,
    );
  }

  /**
   * List Routing Profile Manual Assignment Queues
   *
   * @remarks
   * Lists the manual assignment queues associated with a routing profile. Use cases Following are
   * common uses cases for this API: This API returns list of queues where contacts can be manually
   * assigned or picked by an agent who has access to the Worklist app. The user can additionally
   * filter on queues, if they have access to those queues (otherwise a invalid request exception
   * will be thrown). For information about how manual contact assignment works in the agent
   * workspace, see the Access the Worklist app in the Connect Customer agent workspace in the
   * Connect Customer Administrator Guide. Important things to know This API only returns the manual
   * assignment queues associated with a routing profile. Use the ListRoutingProfileQueues API to
   * list the auto assignment queues for the routing profile. Endpoints: See Connect Customer
   * endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRoutingProfileManualAssignmentQueuesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRoutingProfileManualAssignmentQueues(
    request: Operations.ListRoutingProfileManualAssignmentQueuesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListRoutingProfileManualAssignmentQueuesResponse,
    Operations.ListRoutingProfileManualAssignmentQueuesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/routing-profiles/{InstanceId}/{RoutingProfileId}/manual-assignment-queues",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "RoutingProfileId", value: request.routingProfileId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRoutingProfileManualAssignmentQueuesResponseSchema },
        errorFactory: Operations.ListRoutingProfileManualAssignmentQueuesError,
      },
      options,
    );
  }

  /**
   * List Routing Profiles
   *
   * @remarks
   * Provides summary information about the routing profiles for the specified Connect Customer
   * instance. For more information about routing profiles, see Routing Profiles and Create a
   * Routing Profile in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRoutingProfilesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRoutingProfiles(
    request: Operations.ListRoutingProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRoutingProfilesResponse, Operations.ListRoutingProfilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/routing-profiles-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRoutingProfilesResponseSchema },
        errorFactory: Operations.ListRoutingProfilesError,
      },
      options,
    );
  }

  /**
   * List Security Keys
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Returns a
   * paginated list of all security keys associated with the instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSecurityKeysError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityKeys(
    request: Operations.ListSecurityKeysRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSecurityKeysResponse, Operations.ListSecurityKeysError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/security-keys"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSecurityKeysResponseSchema },
        errorFactory: Operations.ListSecurityKeysError,
      },
      options,
    );
  }

  /**
   * List Security Profile AIAgents
   *
   * @remarks
   * Returns a list of the allowed AI agents in a specific security profile.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSecurityProfileAiAgentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityProfileAiAgents(
    request: Operations.ListSecurityProfileAiAgentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSecurityProfileAiAgentsResponse, Operations.ListSecurityProfileAiAgentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles-ai-agents/{InstanceId}/{SecurityProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SecurityProfileId", value: request.securityProfileId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSecurityProfileAiAgentsResponseSchema },
        errorFactory: Operations.ListSecurityProfileAiAgentsError,
      },
      options,
    );
  }

  /**
   * List Security Profile Applications
   *
   * @remarks
   * Returns a list of third-party applications or MCP Servers in a specific security profile.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSecurityProfileApplicationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityProfileApplications(
    request: Operations.ListSecurityProfileApplicationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSecurityProfileApplicationsResponse, Operations.ListSecurityProfileApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/security-profiles-applications/{InstanceId}/{SecurityProfileId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SecurityProfileId", value: request.securityProfileId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSecurityProfileApplicationsResponseSchema },
        errorFactory: Operations.ListSecurityProfileApplicationsError,
      },
      options,
    );
  }

  /**
   * List Security Profile Flow Modules
   *
   * @remarks
   * A list of Flow Modules an AI Agent can invoke as a tool
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSecurityProfileFlowModulesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityProfileFlowModules(
    request: Operations.ListSecurityProfileFlowModulesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSecurityProfileFlowModulesResponse, Operations.ListSecurityProfileFlowModulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/security-profiles-flow-modules/{InstanceId}/{SecurityProfileId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SecurityProfileId", value: request.securityProfileId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSecurityProfileFlowModulesResponseSchema },
        errorFactory: Operations.ListSecurityProfileFlowModulesError,
      },
      options,
    );
  }

  /**
   * List Security Profile Permissions
   *
   * @remarks
   * Lists the permissions granted to a security profile. For information about security profiles,
   * see Security Profiles in the Connect Customer Administrator Guide. For a mapping of the API
   * name and user interface name of the security profile permissions, see List of security profile
   * permissions.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSecurityProfilePermissionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityProfilePermissions(
    request: Operations.ListSecurityProfilePermissionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSecurityProfilePermissionsResponse, Operations.ListSecurityProfilePermissionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles-permissions/{InstanceId}/{SecurityProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SecurityProfileId", value: request.securityProfileId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSecurityProfilePermissionsResponseSchema },
        errorFactory: Operations.ListSecurityProfilePermissionsError,
      },
      options,
    );
  }

  /**
   * List Security Profiles
   *
   * @remarks
   * Provides summary information about the security profiles for the specified Connect Customer
   * instance. For more information about security profiles, see Security Profiles in the Connect
   * Customer Administrator Guide. For a mapping of the API name and user interface name of the
   * security profile permissions, see List of security profile permissions.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSecurityProfilesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityProfiles(
    request: Operations.ListSecurityProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSecurityProfilesResponse, Operations.ListSecurityProfilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSecurityProfilesResponseSchema },
        errorFactory: Operations.ListSecurityProfilesError,
      },
      options,
    );
  }

  /**
   * List Segment Subscription Events
   *
   * @remarks
   * Returns the most recent membership events for a segment. Each event represents a profile that
   * entered or exited the segment. This operation is paginated.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSegmentSubscriptionEventsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSegmentSubscriptionEvents(
    request: Operations.ListSegmentSubscriptionEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSegmentSubscriptionEventsResponse, Operations.ListSegmentSubscriptionEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/segment-definitions/{SegmentDefinitionName}/subscription-events",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "SegmentDefinitionName", value: request.segmentDefinitionName, schema: s.string() },
        ],
        query: [
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSegmentSubscriptionEventsResponseSchema },
        errorFactory: Operations.ListSegmentSubscriptionEventsError,
      },
      options,
    );
  }

  /**
   * List Templates
   *
   * @remarks
   * Lists all of the templates in a Cases domain. Each list item is a condensed summary object of
   * the template. Other template APIs are: CreateTemplate DeleteTemplate GetTemplate UpdateTemplate
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTemplatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTemplates(
    request: Operations.ListTemplatesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTemplatesResponse, Operations.ListTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/templates-list",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "status", value: request.status, schema: s.optional(s.array(s.string())) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTemplatesResponseSchema },
        errorFactory: Operations.ListTemplatesError,
      },
      options,
    );
  }

  /**
   * List Test Case Execution Records
   *
   * @remarks
   * Lists detailed steps of test case execution that includes all observations along with actions
   * taken and data associated in the specified Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTestCaseExecutionRecordsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTestCaseExecutionRecords(
    request: Operations.ListTestCaseExecutionRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTestCaseExecutionRecordsResponse, Operations.ListTestCaseExecutionRecordsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/test-cases/{InstanceId}/{TestCaseId}/{TestCaseExecutionId}/records",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "TestCaseId", value: request.testCaseId, schema: s.string() },
          { name: "TestCaseExecutionId", value: request.testCaseExecutionId, schema: s.string() },
        ],
        query: [
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusInitiatedSchema)) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTestCaseExecutionRecordsResponseSchema },
        errorFactory: Operations.ListTestCaseExecutionRecordsError,
      },
      options,
    );
  }

  /**
   * List Test Case Executions
   *
   * @remarks
   * Lists all test case executions and allows filtering by test case id, test case name, start
   * time, end time or status of the execution for the specified Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTestCaseExecutionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTestCaseExecutions(
    request: Operations.ListTestCaseExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTestCaseExecutionsResponse, Operations.ListTestCaseExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/test-case-executions/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "testCaseId", value: request.testCaseId, schema: s.optional(s.string()) },
          { name: "testCaseName", value: request.testCaseName, schema: s.optional(s.string()) },
          { name: "startTime", value: request.startTime, schema: s.optional(s.int()) },
          { name: "endTime", value: request.endTime, schema: s.optional(s.int()) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusInitiatedSchema)) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTestCaseExecutionsResponseSchema },
        errorFactory: Operations.ListTestCaseExecutionsError,
      },
      options,
    );
  }

  /**
   * List Test Cases
   *
   * @remarks
   * Lists the test cases present in the specific Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTestCasesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTestCases(
    request: Operations.ListTestCasesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTestCasesResponse, Operations.ListTestCasesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/test-cases-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTestCasesResponseSchema },
        errorFactory: Operations.ListTestCasesError,
      },
      options,
    );
  }

  /**
   * List Traffic Distribution Groups
   *
   * @remarks
   * Lists traffic distribution groups.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTrafficDistributionGroupsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTrafficDistributionGroups(
    request: Operations.ListTrafficDistributionGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListTrafficDistributionGroupsResponse, Operations.ListTrafficDistributionGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/traffic-distribution-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTrafficDistributionGroupsResponseSchema },
        errorFactory: Operations.ListTrafficDistributionGroupsError,
      },
      options,
    );
  }

  /**
   * List User Hierarchy Groups
   *
   * @remarks
   * Provides summary information about the hierarchy groups for the specified Connect Customer
   * instance. For more information about agent hierarchies, see Set Up Agent Hierarchies in the
   * Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListUserHierarchyGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserHierarchyGroups(
    request: Operations.ListUserHierarchyGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListUserHierarchyGroupsResponse, Operations.ListUserHierarchyGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/user-hierarchy-groups-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listUserHierarchyGroupsResponseSchema },
        errorFactory: Operations.ListUserHierarchyGroupsError,
      },
      options,
    );
  }

  /**
   * List User Proficiencies
   *
   * @remarks
   * Lists proficiencies associated with a user.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListUserProficienciesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserProficiencies(
    request: Operations.ListUserProficienciesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListUserProficienciesResponse, Operations.ListUserProficienciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/proficiencies"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "UserId", value: request.userId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listUserProficienciesResponseSchema },
        errorFactory: Operations.ListUserProficienciesError,
      },
      options,
    );
  }

  /**
   * List Users
   *
   * @remarks
   * Provides summary information about the users for the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListUsersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUsers(
    request: Operations.ListUsersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListUsersResponse, Operations.ListUsersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listUsersResponseSchema },
        errorFactory: Operations.ListUsersError,
      },
      options,
    );
  }

  /**
   * Opt Out Speaker
   *
   * @remarks
   * Opts out a speaker from Voice ID. A speaker can be opted out regardless of whether or not they
   * already exist in Voice ID. If they don't yet exist, a new speaker is created in an opted out
   * state. If they already exist, their existing status is overridden and they are opted out.
   * Enrollment and evaluation authentication requests are rejected for opted out speakers, and
   * opted out speakers have no voice embeddings stored in Voice ID.
   *
   * @returns Success
   *
   * @throws {@link Operations.OptOutSpeakerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  optOutSpeaker(
    request: Operations.OptOutSpeakerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.OptOutSpeakerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#OptOutSpeaker"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetOptOutSpeakerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.OptOutSpeakerError,
      },
      options,
    );
  }

  /**
   * Pause Campaign
   *
   * @remarks
   * Pauses a campaign for the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Operations.PauseCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  pauseCampaign(
    request: Operations.PauseCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.PauseCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns/{id}/pause"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.PauseCampaignError,
      },
      options,
    );
  }

  /**
   * Pause Campaign
   *
   * @remarks
   * Pauses a campaign for the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Operations.PauseCampaign1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  pauseCampaign1(
    request: Operations.PauseCampaign1Request,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.PauseCampaign1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}/pause"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.PauseCampaign1Error,
      },
      options,
    );
  }

  /**
   * Put Case Event Configuration
   *
   * @remarks
   * Adds case event publishing configuration. For a complete list of fields you can add to the
   * event message, see Create case fields in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutCaseEventConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putCaseEventConfiguration(
    request: Operations.PutCaseEventConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.PutCaseEventConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/case-event-configuration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getCaseEventConfigurationResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.PutCaseEventConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Dial Request Batch
   *
   * @remarks
   * Creates dials requests for the specified campaign Amazon Connect account. This API is
   * idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutDialRequestBatchError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putDialRequestBatch(
    request: Operations.PutDialRequestBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<PutDialRequestBatchResponse, Operations.PutDialRequestBatchError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns/{id}/dial-requests"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => campaignsDialRequestsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putDialRequestBatchResponseSchema },
        errorFactory: Operations.PutDialRequestBatchError,
      },
      options,
    );
  }

  /**
   * Put Outbound Request Batch
   *
   * @remarks
   * Creates outbound requests for the specified campaign Amazon Connect account. This API is
   * idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutOutboundRequestBatchError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putOutboundRequestBatch(
    request: Operations.PutOutboundRequestBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<PutOutboundRequestBatchResponse, Operations.PutOutboundRequestBatchError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/campaigns/{id}/outbound-requests",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsOutboundRequestsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putOutboundRequestBatchResponseSchema },
        errorFactory: Operations.PutOutboundRequestBatchError,
      },
      options,
    );
  }

  /**
   * Put Profile Outbound Request Batch
   *
   * @remarks
   * Takes in a list of profile outbound requests to be placed as part of an outbound campaign. This
   * API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutProfileOutboundRequestBatchError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putProfileOutboundRequestBatch(
    request: Operations.PutProfileOutboundRequestBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<PutProfileOutboundRequestBatchResponse, Operations.PutProfileOutboundRequestBatchError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/campaigns/{id}/profile-outbound-requests",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsProfileOutboundRequestsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putProfileOutboundRequestBatchResponseSchema },
        errorFactory: Operations.PutProfileOutboundRequestBatchError,
      },
      options,
    );
  }

  /**
   * Replicate Instance
   *
   * @remarks
   * Replicates an Connect Customer instance in the specified Amazon Web Services Region and copies
   * configuration information for Connect Customer resources across Amazon Web Services Regions.
   * For more information about replicating an Connect Customer instance, see Create a replica of
   * your existing Connect Customer instance in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ReplicateInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replicateInstance(
    request: Operations.ReplicateInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<ReplicateInstanceResponse, Operations.ReplicateInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/replicate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceReplicateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: replicateInstanceResponseSchema },
        errorFactory: Operations.ReplicateInstanceError,
      },
      options,
    );
  }

  /**
   * Resume Campaign
   *
   * @remarks
   * Stops a campaign for the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ResumeCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeCampaign(
    request: Operations.ResumeCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.ResumeCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns/{id}/resume"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.ResumeCampaignError,
      },
      options,
    );
  }

  /**
   * Resume Campaign
   *
   * @remarks
   * Stops a campaign for the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ResumeCampaign1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeCampaign1(
    request: Operations.ResumeCampaign1Request,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.ResumeCampaign1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}/resume"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.ResumeCampaign1Error,
      },
      options,
    );
  }

  /**
   * Search Agent Statuses
   *
   * @remarks
   * Searches AgentStatuses in an Connect Customer instance, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchAgentStatusesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchAgentStatuses(
    request: Operations.SearchAgentStatusesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchAgentStatusesResponse, Operations.SearchAgentStatusesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-agent-statuses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchAgentStatusesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchAgentStatusesResponseSchema },
        errorFactory: Operations.SearchAgentStatusesError,
      },
      options,
    );
  }

  /**
   * Search All Related Items
   *
   * @remarks
   * Searches for related items across all cases within a domain. This is a global search operation
   * that returns related items from multiple cases, unlike the case-specific SearchRelatedItems
   * API. Use cases Following are common uses cases for this API: Find cases with similar issues
   * across the domain. For example, search for all cases containing comments about "product defect"
   * to identify patterns and existing solutions. Locate all cases associated with specific contacts
   * or orders. For example, find all cases linked to a contactArn to understand the complete
   * customer journey. Monitor SLA compliance across cases. For example, search for all cases with
   * "Active" SLA status to prioritize remediation efforts. Important things to know This API
   * returns case identifiers, not complete case objects. To retrieve full case details, you must
   * make additional calls to the GetCase API for each returned case ID. This API searches across
   * related items content, not case fields. Use the SearchCases API to search within case field
   * values. Endpoints: See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchAllRelatedItemsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchAllRelatedItems(
    request: Operations.SearchAllRelatedItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchAllRelatedItemsResponse, Operations.SearchAllRelatedItemsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/related-items-search",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsRelatedItemsSearchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchAllRelatedItemsResponseSchema },
        errorFactory: Operations.SearchAllRelatedItemsError,
      },
      options,
    );
  }

  /**
   * Search Cases
   *
   * @remarks
   * Searches for cases within their associated Cases domain. Search results are returned as a
   * paginated list of abridged case documents. For customer_id you must provide the full customer
   * profile ARN in this format: arn:aws:profile:your AWS Region:your AWS account
   * ID:domains/profiles domain name/profiles/profile ID.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchCasesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchCases(
    request: Operations.SearchCasesRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchCasesResponse, Operations.SearchCasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases-search",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCasesSearchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchCasesResponseSchema },
        errorFactory: Operations.SearchCasesError,
      },
      options,
    );
  }

  /**
   * Search Contact Evaluations
   *
   * @remarks
   * Searches contact evaluations in an Connect Customer instance, with optional filtering. Use
   * cases Following are common uses cases for this API: Find contact evaluations by using specific
   * search criteria. Find contact evaluations that are tagged with a specific set of tags.
   * Important things to know A Search operation, unlike a List operation, takes time to index
   * changes to resource (create, update or delete). If you don't see updated information for
   * recently changed contact evaluations, try calling the API again in a few seconds. Endpoints:
   * See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchContactEvaluationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchContactEvaluations(
    request: Operations.SearchContactEvaluationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchContactEvaluationsResponse, Operations.SearchContactEvaluationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-contact-evaluations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchContactEvaluationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchContactEvaluationsResponseSchema },
        errorFactory: Operations.SearchContactEvaluationsError,
      },
      options,
    );
  }

  /**
   * Search Contact Flow Modules
   *
   * @remarks
   * Searches the flow modules in an Connect Customer instance, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchContactFlowModulesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchContactFlowModules(
    request: Operations.SearchContactFlowModulesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchContactFlowModulesResponse, Operations.SearchContactFlowModulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-contact-flow-modules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchContactFlowModulesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchContactFlowModulesResponseSchema },
        errorFactory: Operations.SearchContactFlowModulesError,
      },
      options,
    );
  }

  /**
   * Search Contact Flows
   *
   * @remarks
   * Searches the flows in an Connect Customer instance, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchContactFlowsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchContactFlows(
    request: Operations.SearchContactFlowsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchContactFlowsResponse, Operations.SearchContactFlowsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-contact-flows"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchContactFlowsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchContactFlowsResponseSchema },
        errorFactory: Operations.SearchContactFlowsError,
      },
      options,
    );
  }

  /**
   * Search Data Tables
   *
   * @remarks
   * Searches for data tables based on the table's ID, name, and description. In the future, this
   * operation can support searching on attribute names and possibly primary values. Follows other
   * search operations closely and supports both search criteria and filters.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchDataTablesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchDataTables(
    request: Operations.SearchDataTablesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchDataTablesResponse, Operations.SearchDataTablesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-data-tables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchDataTablesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchDataTablesResponseSchema },
        errorFactory: Operations.SearchDataTablesError,
      },
      options,
    );
  }

  /**
   * Search Email Addresses
   *
   * @remarks
   * Searches email address in an instance, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchEmailAddressesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchEmailAddresses(
    request: Operations.SearchEmailAddressesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchEmailAddressesResponse, Operations.SearchEmailAddressesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-email-addresses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchEmailAddressesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchEmailAddressesResponseSchema },
        errorFactory: Operations.SearchEmailAddressesError,
      },
      options,
    );
  }

  /**
   * Search Evaluation Forms
   *
   * @remarks
   * Searches evaluation forms in an Connect Customer instance, with optional filtering. Use cases
   * Following are common uses cases for this API: List all evaluation forms in an instance. Find
   * all evaluation forms that meet specific criteria, such as Title, Description, Status, and more.
   * Find all evaluation forms that are tagged with a specific set of tags. Important things to know
   * A Search operation, unlike a List operation, takes time to index changes to resource (create,
   * update or delete). If you don't see updated information for recently changed contact
   * evaluations, try calling the API again in a few seconds. Endpoints: See Connect Customer
   * endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchEvaluationFormsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchEvaluationForms(
    request: Operations.SearchEvaluationFormsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchEvaluationFormsResponse, Operations.SearchEvaluationFormsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-evaluation-forms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchEvaluationFormsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchEvaluationFormsResponseSchema },
        errorFactory: Operations.SearchEvaluationFormsError,
      },
      options,
    );
  }

  /**
   * Search Hours Of Operation Overrides
   *
   * @remarks
   * Searches the hours of operation overrides.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchHoursOfOperationOverridesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchHoursOfOperationOverrides(
    request: Operations.SearchHoursOfOperationOverridesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchHoursOfOperationOverridesResponse, Operations.SearchHoursOfOperationOverridesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-hours-of-operation-overrides"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchHoursOfOperationOverridesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchHoursOfOperationOverridesResponseSchema },
        errorFactory: Operations.SearchHoursOfOperationOverridesError,
      },
      options,
    );
  }

  /**
   * Search Hours Of Operations
   *
   * @remarks
   * Searches the hours of operation in an Connect Customer instance, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchHoursOfOperationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchHoursOfOperations(
    request: Operations.SearchHoursOfOperationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchHoursOfOperationsResponse, Operations.SearchHoursOfOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-hours-of-operations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchHoursOfOperationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchHoursOfOperationsResponseSchema },
        errorFactory: Operations.SearchHoursOfOperationsError,
      },
      options,
    );
  }

  /**
   * Search Metrics
   *
   * @remarks
   * Searches for metrics in the specified Connect Customer instance using search criteria and
   * optional tag-based filters. Use pagination to ensure that the operation returns quickly and
   * successfully.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchMetricsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchMetrics(
    request: Operations.SearchMetricsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchMetricsResponse, Operations.SearchMetricsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-metrics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchMetricsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchMetricsResponseSchema },
        errorFactory: Operations.SearchMetricsError,
      },
      options,
    );
  }

  /**
   * Search Notifications
   *
   * @remarks
   * Searches for notifications based on specified criteria and filters. Returns a paginated list of
   * notifications matching the search parameters, ordered by descending creation time. Supports
   * filtering by content and tags.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchNotificationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchNotifications(
    request: Operations.SearchNotificationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchNotificationsResponse, Operations.SearchNotificationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-notifications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchNotificationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchNotificationsResponseSchema },
        errorFactory: Operations.SearchNotificationsError,
      },
      options,
    );
  }

  /**
   * Search Predefined Attributes
   *
   * @remarks
   * Searches predefined attributes that meet certain criteria. A predefined attribute is made up of
   * a name and a value. You can use predefined attributes for: Routing proficiency (for example,
   * agent certification) that has predefined values (for example, a list of possible
   * certifications). For more information, see Create predefined attributes for routing contacts to
   * agents. Contact information that varies between transfers or conferences, such as the name of
   * the business unit handling the contact. For more information, see Use contact segment
   * attributes. For the predefined attributes per instance quota, see Connect Customer quotas.
   * Endpoints: See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchPredefinedAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchPredefinedAttributes(
    request: Operations.SearchPredefinedAttributesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchPredefinedAttributesResponse, Operations.SearchPredefinedAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-predefined-attributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchPredefinedAttributesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchPredefinedAttributesResponseSchema },
        errorFactory: Operations.SearchPredefinedAttributesError,
      },
      options,
    );
  }

  /**
   * Search Prompts
   *
   * @remarks
   * Searches prompts in an Connect Customer instance, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchPromptsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchPrompts(
    request: Operations.SearchPromptsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchPromptsResponse, Operations.SearchPromptsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-prompts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchPromptsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchPromptsResponseSchema },
        errorFactory: Operations.SearchPromptsError,
      },
      options,
    );
  }

  /**
   * Search Queues
   *
   * @remarks
   * Searches queues in an Connect Customer instance, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchQueuesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchQueues(
    request: Operations.SearchQueuesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchQueuesResponse, Operations.SearchQueuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-queues"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchQueuesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchQueuesResponseSchema },
        errorFactory: Operations.SearchQueuesError,
      },
      options,
    );
  }

  /**
   * Search Quick Connects
   *
   * @remarks
   * Searches quick connects in an Connect Customer instance, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchQuickConnectsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchQuickConnects(
    request: Operations.SearchQuickConnectsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchQuickConnectsResponse, Operations.SearchQuickConnectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-quick-connects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchQuickConnectsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchQuickConnectsResponseSchema },
        errorFactory: Operations.SearchQuickConnectsError,
      },
      options,
    );
  }

  /**
   * Search Recommendations
   *
   * @remarks
   * Retrieves recommendations for a profile in a specific domain. The profile is identified using a
   * search key, which consists of a KeyName and a KeyValues list. The KeyName can be a predefined
   * key (for example, _profileId, _phone, _email) or a custom-defined key. The search key must
   * match exactly one profile. If no profile matches the search key, the operation returns a
   * ResourceNotFoundException. If more than one profile matches the search key, the operation
   * returns a BadRequestException. You can use the SearchProfiles API to review the matching
   * profiles.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchRecommendationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchRecommendations(
    request: Operations.SearchRecommendationsRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchRecommendationsResponse, Operations.SearchRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/recommendations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsRecommendationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchRecommendationsResponseSchema },
        errorFactory: Operations.SearchRecommendationsError,
      },
      options,
    );
  }

  /**
   * Search Related Items
   *
   * @remarks
   * Searches for related items that are associated with a case. If no filters are provided, this
   * returns all related items associated with a case.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchRelatedItemsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchRelatedItems(
    request: Operations.SearchRelatedItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchRelatedItemsResponse, Operations.SearchRelatedItemsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases/{caseId}/related-items-search",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "caseId", value: request.caseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCasesRelatedItemsSearchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchRelatedItemsResponseSchema },
        errorFactory: Operations.SearchRelatedItemsError,
      },
      options,
    );
  }

  /**
   * Search Resource Tags
   *
   * @remarks
   * Searches tags used in an Connect Customer instance using optional search criteria.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchResourceTagsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchResourceTags(
    request: Operations.SearchResourceTagsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchResourceTagsResponse, Operations.SearchResourceTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-resource-tags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchResourceTagsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchResourceTagsResponseSchema },
        errorFactory: Operations.SearchResourceTagsError,
      },
      options,
    );
  }

  /**
   * Search Routing Profiles
   *
   * @remarks
   * Searches routing profiles in an Connect Customer instance, with optional filtering.
   * SearchRoutingProfiles does not populate LastModifiedRegion, LastModifiedTime,
   * MediaConcurrencies.CrossChannelBehavior, and AgentAvailabilityTimer in its response, but
   * DescribeRoutingProfile does.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchRoutingProfilesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchRoutingProfiles(
    request: Operations.SearchRoutingProfilesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchRoutingProfilesResponse, Operations.SearchRoutingProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-routing-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchRoutingProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchRoutingProfilesResponseSchema },
        errorFactory: Operations.SearchRoutingProfilesError,
      },
      options,
    );
  }

  /**
   * Search Rules
   *
   * @remarks
   * Searches rules in an Connect Customer instance, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchRulesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchRules(
    request: Operations.SearchRulesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchRulesResponse, Operations.SearchRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-rules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchRulesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchRulesResponseSchema },
        errorFactory: Operations.SearchRulesError,
      },
      options,
    );
  }

  /**
   * Search Security Profiles
   *
   * @remarks
   * Searches security profiles in an Connect Customer instance, with optional filtering. For
   * information about security profiles, see Security Profiles in the Connect Customer
   * Administrator Guide. For a mapping of the API name and user interface name of the security
   * profile permissions, see List of security profile permissions.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchSecurityProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchSecurityProfiles(
    request: Operations.SearchSecurityProfilesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchSecurityProfilesResponse, Operations.SearchSecurityProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-security-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchSecurityProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchSecurityProfilesResponseSchema },
        errorFactory: Operations.SearchSecurityProfilesError,
      },
      options,
    );
  }

  /**
   * Search Test Cases
   *
   * @remarks
   * Searches for test cases in the specified Amazon Connect instance, with optional filtering.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchTestCasesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchTestCases(
    request: Operations.SearchTestCasesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchTestCasesResponse, Operations.SearchTestCasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-test-cases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchTestCasesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchTestCasesResponseSchema },
        errorFactory: Operations.SearchTestCasesError,
      },
      options,
    );
  }

  /**
   * Search User Hierarchy Groups
   *
   * @remarks
   * Searches UserHierarchyGroups in an Connect Customer instance, with optional filtering. The
   * UserHierarchyGroup with "LevelId": "0" is the foundation for building levels on top of an
   * instance. It is not user-definable, nor is it visible in the UI.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchUserHierarchyGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchUserHierarchyGroups(
    request: Operations.SearchUserHierarchyGroupsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchUserHierarchyGroupsResponse, Operations.SearchUserHierarchyGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-user-hierarchy-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchUserHierarchyGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchUserHierarchyGroupsResponseSchema },
        errorFactory: Operations.SearchUserHierarchyGroupsError,
      },
      options,
    );
  }

  /**
   * Search Users
   *
   * @remarks
   * Searches users in an Connect Customer instance, with optional filtering.
   * AfterContactWorkTimeLimit is returned in milliseconds.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchUsersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchUsers(
    request: Operations.SearchUsersRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchUsersResponse, Operations.SearchUsersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-users"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchUsersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchUsersResponseSchema },
        errorFactory: Operations.SearchUsersError,
      },
      options,
    );
  }

  /**
   * Search Views
   *
   * @remarks
   * Searches views based on name, description, or tags.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchViewsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchViews(
    request: Operations.SearchViewsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchViewsResponse, Operations.SearchViewsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-views"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchViewsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchViewsResponseSchema },
        errorFactory: Operations.SearchViewsError,
      },
      options,
    );
  }

  /**
   * Search Vocabularies
   *
   * @remarks
   * Searches for vocabularies within a specific Connect Customer instance using State,
   * NameStartsWith, and LanguageCode.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchVocabulariesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchVocabularies(
    request: Operations.SearchVocabulariesRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchVocabulariesResponse, Operations.SearchVocabulariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/vocabulary-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => vocabularySummaryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchVocabulariesResponseSchema },
        errorFactory: Operations.SearchVocabulariesError,
      },
      options,
    );
  }

  /**
   * Search Workspace Associations
   *
   * @remarks
   * Searches for workspace associations with users or routing profiles based on various criteria.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchWorkspaceAssociationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchWorkspaceAssociations(
    request: Operations.SearchWorkspaceAssociationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchWorkspaceAssociationsResponse, Operations.SearchWorkspaceAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-workspace-associations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchWorkspaceAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchWorkspaceAssociationsResponseSchema },
        errorFactory: Operations.SearchWorkspaceAssociationsError,
      },
      options,
    );
  }

  /**
   * Search Workspaces
   *
   * @remarks
   * Searches workspaces based on name, description, visibility, or tags.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchWorkspacesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchWorkspaces(
    request: Operations.SearchWorkspacesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SearchWorkspacesResponse, Operations.SearchWorkspacesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search-workspaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchWorkspacesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchWorkspacesResponseSchema },
        errorFactory: Operations.SearchWorkspacesError,
      },
      options,
    );
  }

  /**
   * Send Chat Integration Event
   *
   * @remarks
   * Processes chat integration events from Amazon Web Services or external integrations to Connect
   * Customer. A chat integration event includes: SourceId, DestinationId, and Subtype: a set of
   * identifiers, uniquely representing a chat ChatEvent: details of the chat action to perform such
   * as sending a message, event, or disconnecting from a chat When a chat integration event is sent
   * with chat identifiers that do not map to an active chat contact, a new chat contact is also
   * created before handling chat action. Access to this API is currently restricted to Amazon Web
   * Services End User Messaging for supporting SMS integration.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendChatIntegrationEventError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendChatIntegrationEvent(
    request: Operations.SendChatIntegrationEventRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SendChatIntegrationEventResponse, Operations.SendChatIntegrationEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/chat-integration-event"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => chatIntegrationEventRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sendChatIntegrationEventResponseSchema },
        errorFactory: Operations.SendChatIntegrationEventError,
      },
      options,
    );
  }

  /**
   * Send Outbound Email
   *
   * @remarks
   * Send outbound email for outbound campaigns. For more information about outbound campaigns, see
   * Set up Connect Customer outbound campaigns. Only the Connect Customer outbound campaigns
   * service principal is allowed to assume a role in your account and call this API.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendOutboundEmailError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendOutboundEmail(
    request: Operations.SendOutboundEmailRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.SendOutboundEmailError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/outbound-email"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceOutboundEmailRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.SendOutboundEmailError,
      },
      options,
    );
  }

  /**
   * Send Outbound Web Notification
   *
   * @remarks
   * Sends an outbound web notification to a customer's web browser for outbound campaigns. For more
   * information about outbound campaigns, see Set up Connect Customer outbound campaigns. Only the
   * Connect Customer outbound campaigns service principal is allowed to assume a role in your
   * account and call this API.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendOutboundWebNotificationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendOutboundWebNotification(
    request: Operations.SendOutboundWebNotificationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.SendOutboundWebNotificationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/outbound-web-notification"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceOutboundWebNotificationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.SendOutboundWebNotificationError,
      },
      options,
    );
  }

  /**
   * Start Evaluation Form Validation
   *
   * @remarks
   * Starts an asynchronous validation process for an evaluation form version in the specified
   * Connect Customer instance. The validation first performs structural checks on the form content
   * (such as verifying required fields, valid scoring configuration, and correct conditional
   * logic), then asynchronously analyzes questions configured for generative AI evaluation against
   * a set of best practices. Use GetEvaluationFormValidation to retrieve the status and results
   * once the validation completes.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartEvaluationFormValidationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startEvaluationFormValidation(
    request: Operations.StartEvaluationFormValidationRequest,
    options?: RequestOptions,
  ): ApiPromise<StartEvaluationFormValidationResponse, Operations.StartEvaluationFormValidationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/evaluation-forms/{InstanceId}/{EvaluationFormId}/validate"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationFormId", value: request.evaluationFormId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluationFormsValidateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startEvaluationFormValidationResponseSchema },
        errorFactory: Operations.StartEvaluationFormValidationError,
      },
      options,
    );
  }

  /**
   * Start Merge Cases
   *
   * @remarks
   * Merges a secondary case into a primary case. The primary case, which you specify in the request
   * URI, remains active. Both cases must belong to the same domain. The merge runs asynchronously.
   * To track its progress, call GetMergeCasesStatus. When the merge finishes, the selected field
   * values and related items from the secondary case are on the primary case, the two cases are
   * linked, and the secondary case is closed. Both cases record the merge in their audit history.
   * For more information, see GetCaseAuditEvents. Important things to know Both cases must have the
   * same customer, or at least one of them must have no customer. While the merge runs, you can't
   * modify the secondary case or its related items, and you can't delete the primary case. These
   * requests return a ConflictException. After the merge, the secondary case can be reopened,
   * updated, and deleted, but it can't be merged again. The request fails with a
   * ValidationException, and no merge starts, if: The primary case and the secondary case are the
   * same case. Either case is closed. Both cases have a customer, and the customers are different.
   * fieldsConfiguration selects a field that can't be merged, or a field that the secondary cas
   *
   * @returns Success
   *
   * @throws {@link Operations.StartMergeCasesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMergeCases(
    request: Operations.StartMergeCasesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StartMergeCasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases/{caseId}/merge",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "caseId", value: request.caseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCasesMergeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StartMergeCasesError,
      },
      options,
    );
  }

  /**
   * Start Test Case Execution
   *
   * @remarks
   * Starts executing a published test case.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartTestCaseExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startTestCaseExecution(
    request: Operations.StartTestCaseExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<StartTestCaseExecutionResponse, Operations.StartTestCaseExecutionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/test-cases/{InstanceId}/{TestCaseId}/start-execution"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "TestCaseId", value: request.testCaseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => testCasesStartExecutionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startTestCaseExecutionResponseSchema },
        errorFactory: Operations.StartTestCaseExecutionError,
      },
      options,
    );
  }

  /**
   * Stop Test Case Execution
   *
   * @remarks
   * Stops a running test execution.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopTestCaseExecutionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopTestCaseExecution(
    request: Operations.StopTestCaseExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StopTestCaseExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/test-cases/{InstanceId}/{TestCaseId}/{TestCaseExecutionId}/stop-execution",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "TestCaseExecutionId", value: request.testCaseExecutionId, schema: s.string() },
          { name: "TestCaseId", value: request.testCaseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => testCasesTestCaseExecutionIdStopExecutionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StopTestCaseExecutionError,
      },
      options,
    );
  }

  /**
   * Submit Contact Evaluation
   *
   * @remarks
   * Submits a contact evaluation in the specified Connect Customer instance. Answers included in
   * the request are merged with existing answers for the given evaluation. If no answers or notes
   * are passed, the evaluation is submitted with the existing answers and notes. You can delete an
   * answer or note by passing an empty object ({}) to the question identifier. If a contact
   * evaluation is already in submitted state, this operation will trigger a resubmission.
   *
   * @returns Success
   *
   * @throws {@link Operations.SubmitContactEvaluationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitContactEvaluation(
    request: Operations.SubmitContactEvaluationRequest,
    options?: RequestOptions,
  ): ApiPromise<SubmitContactEvaluationResponse, Operations.SubmitContactEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact-evaluations/{InstanceId}/{EvaluationId}/submit"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationId", value: request.evaluationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactEvaluationsSubmitRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: submitContactEvaluationResponseSchema },
        errorFactory: Operations.SubmitContactEvaluationError,
      },
      options,
    );
  }

  /**
   * Update Authentication Profile
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. To request access
   * to this API, contact Amazon Web Services Support. Updates the selected authentication profile.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateAuthenticationProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAuthenticationProfile(
    request: Operations.UpdateAuthenticationProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateAuthenticationProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/authentication-profiles/{InstanceId}/{AuthenticationProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "AuthenticationProfileId", value: request.authenticationProfileId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => authenticationProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateAuthenticationProfileError,
      },
      options,
    );
  }

  /**
   * Update Campaign Channel Subtype Config
   *
   * @remarks
   * Updates the channel subtype config of a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCampaignChannelSubtypeConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaignChannelSubtypeConfig(
    request: Operations.UpdateCampaignChannelSubtypeConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateCampaignChannelSubtypeConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/campaigns/{id}/channel-subtype-config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsChannelSubtypeConfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateCampaignChannelSubtypeConfigError,
      },
      options,
    );
  }

  /**
   * Update Campaign Communication Time
   *
   * @remarks
   * Updates the communication time config for a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCampaignCommunicationTimeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaignCommunicationTime(
    request: Operations.UpdateCampaignCommunicationTimeRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateCampaignCommunicationTimeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/campaigns/{id}/communication-time",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsCommunicationTimeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateCampaignCommunicationTimeError,
      },
      options,
    );
  }

  /**
   * Update Campaign Dialer Config
   *
   * @remarks
   * Updates the dialer config of a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCampaignDialerConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaignDialerConfig(
    request: Operations.UpdateCampaignDialerConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateCampaignDialerConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns/{id}/dialer-config"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => campaignsDialerConfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateCampaignDialerConfigError,
      },
      options,
    );
  }

  /**
   * Update Campaign Entry Limits
   *
   * @remarks
   * Updates the entry limits config for a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCampaignEntryLimitsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaignEntryLimits(
    request: Operations.UpdateCampaignEntryLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateCampaignEntryLimitsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}/entry-limits"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsEntryLimitsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateCampaignEntryLimitsError,
      },
      options,
    );
  }

  /**
   * Update Campaign Flow Association
   *
   * @remarks
   * Updates the campaign flow associated with a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCampaignFlowAssociationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaignFlowAssociation(
    request: Operations.UpdateCampaignFlowAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateCampaignFlowAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}/flow"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsFlowRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateCampaignFlowAssociationError,
      },
      options,
    );
  }

  /**
   * Update Campaign Outbound Call Config
   *
   * @remarks
   * Updates the outbound call config of a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCampaignOutboundCallConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaignOutboundCallConfig(
    request: Operations.UpdateCampaignOutboundCallConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateCampaignOutboundCallConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/campaigns/{id}/outbound-call-config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => campaignsOutboundCallConfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateCampaignOutboundCallConfigError,
      },
      options,
    );
  }

  /**
   * Update Campaign Schedule
   *
   * @remarks
   * Updates the schedule for a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCampaignScheduleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaignSchedule(
    request: Operations.UpdateCampaignScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateCampaignScheduleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}/schedule"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsScheduleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateCampaignScheduleError,
      },
      options,
    );
  }

  /**
   * Update Campaign Source
   *
   * @remarks
   * Updates the campaign source with a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCampaignSourceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaignSource(
    request: Operations.UpdateCampaignSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateCampaignSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}/source"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsSourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateCampaignSourceError,
      },
      options,
    );
  }

  /**
   * Update Contact Routing Data
   *
   * @remarks
   * Updates routing priority and age on the contact (QueuePriority and
   * QueueTimeAdjustmentInSeconds). These properties can be used to change a customer's position in
   * the queue. For example, you can move a contact to the back of the queue by setting a lower
   * routing priority relative to other contacts in queue; or you can move a contact to the front of
   * the queue by increasing the routing age which will make the contact look artificially older and
   * therefore higher up in the first-in-first-out routing order. Note that adjusting the routing
   * age of a contact affects only its position in queue, and not its actual queue wait time as
   * reported through metrics. These properties can also be updated by using the Set routing
   * priority / age flow block. Either QueuePriority or QueueTimeAdjustmentInSeconds should be
   * provided within the request body, but not both.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateContactRoutingDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactRoutingData(
    request: Operations.UpdateContactRoutingDataRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateContactRoutingDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contacts/{InstanceId}/{ContactId}/routing-data"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactsRoutingDataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateContactRoutingDataError,
      },
      options,
    );
  }

  /**
   * Update Cross Region Routing
   *
   * @remarks
   * Updates the cross-region routing configuration for an Amazon Connect Global Resiliency instance
   * enabled for global routing. When invoked with IsolatedAll set to true, this operation disables
   * cross-region routing, meaning contacts originating in one Region will no longer be routed to
   * agents in another Region. This operation is available only for Amazon Connect Global Resiliency
   * instances enabled for global routing. Reporting and contact search continue to operate globally
   * after you use this operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCrossRegionRoutingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCrossRegionRouting(
    request: Operations.UpdateCrossRegionRoutingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateCrossRegionRoutingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/cross-region-routing/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => crossRegionRoutingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateCrossRegionRoutingError,
      },
      options,
    );
  }

  /**
   * Update Outbound Email Contact Message
   *
   * @remarks
   * Updates the draft outbound email message for a contact. Use this operation to save changes to
   * an in-progress outbound email reply before you send it. This operation applies only to contacts
   * with an OUTBOUND or AGENT_REPLY initiation method; it isn't supported for flow-initiated
   * emails.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateOutboundEmailContactMessageError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateOutboundEmailContactMessage(
    request: Operations.UpdateOutboundEmailContactMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateOutboundEmailContactMessageResponse,
    Operations.UpdateOutboundEmailContactMessageError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/instances/{InstanceId}/contacts/{ContactId}/outbound-email-message",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instancesContactsOutboundEmailMessageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateOutboundEmailContactMessageResponseSchema },
        errorFactory: Operations.UpdateOutboundEmailContactMessageError,
      },
      options,
    );
  }

  /**
   * Update Queue Max Contacts
   *
   * @remarks
   * Updates the maximum number of contacts allowed in a queue before it is considered full.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateQueueMaxContactsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateQueueMaxContacts(
    request: Operations.UpdateQueueMaxContactsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateQueueMaxContactsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/max-contacts"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queuesMaxContactsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateQueueMaxContactsError,
      },
      options,
    );
  }

  /**
   * Update Queue Outbound Caller Config
   *
   * @remarks
   * Updates the outbound caller ID name, number, and outbound whisper flow for a specified queue.
   * If the phone number is claimed to a traffic distribution group that was created in the same
   * Region as the Connect Customer instance where you are calling this API, then you can use a full
   * phone number ARN or a UUID for OutboundCallerIdNumberId. However, if the phone number is
   * claimed to a traffic distribution group that is in one Region, and you are calling this API
   * from an instance in another Amazon Web Services Region that is associated with the traffic
   * distribution group, you must provide a full phone number ARN. If a UUID is provided in this
   * scenario, you will receive a ResourceNotFoundException. Only use the phone number ARN format
   * that doesn't contain instance in the path, for example,
   * arn:aws:connect:us-east-1:1234567890:phone-number/uuid. This is the same ARN format that is
   * returned when you call the ListPhoneNumbersV2 API. If you plan to use IAM policies to
   * allow/deny access to this API for phone number resources claimed to a traffic distribution
   * group, see Allow or Deny queue API actions for phone numbers in a replica Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateQueueOutboundCallerConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateQueueOutboundCallerConfig(
    request: Operations.UpdateQueueOutboundCallerConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateQueueOutboundCallerConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/outbound-caller-config"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queuesOutboundCallerConfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateQueueOutboundCallerConfigError,
      },
      options,
    );
  }

  /**
   * Update Queue Outbound Email Config
   *
   * @remarks
   * Updates the outbound email address Id for a specified queue.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateQueueOutboundEmailConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateQueueOutboundEmailConfig(
    request: Operations.UpdateQueueOutboundEmailConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateQueueOutboundEmailConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/outbound-email-config"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queuesOutboundEmailConfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateQueueOutboundEmailConfigError,
      },
      options,
    );
  }

  /**
   * Update Queue Status
   *
   * @remarks
   * Updates the status of the queue.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateQueueStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateQueueStatus(
    request: Operations.UpdateQueueStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateQueueStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/status"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queuesStatusRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateQueueStatusError,
      },
      options,
    );
  }

  /**
   * Update Routing Profile Agent Availability Timer
   *
   * @remarks
   * Whether agents with this routing profile will have their routing order calculated based on time
   * since their last inbound contact or longest idle time.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRoutingProfileAgentAvailabilityTimerError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRoutingProfileAgentAvailabilityTimer(
    request: Operations.UpdateRoutingProfileAgentAvailabilityTimerRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateRoutingProfileAgentAvailabilityTimerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/routing-profiles/{InstanceId}/{RoutingProfileId}/agent-availability-timer",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "RoutingProfileId", value: request.routingProfileId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => routingProfilesAgentAvailabilityTimerRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateRoutingProfileAgentAvailabilityTimerError,
      },
      options,
    );
  }

  /**
   * Update Routing Profile Concurrency
   *
   * @remarks
   * Updates the channels that agents can handle in the Contact Control Panel (CCP) for a routing
   * profile.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRoutingProfileConcurrencyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRoutingProfileConcurrency(
    request: Operations.UpdateRoutingProfileConcurrencyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateRoutingProfileConcurrencyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/routing-profiles/{InstanceId}/{RoutingProfileId}/concurrency"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "RoutingProfileId", value: request.routingProfileId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => routingProfilesConcurrencyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateRoutingProfileConcurrencyError,
      },
      options,
    );
  }

  /**
   * Update Routing Profile Default Outbound Queue
   *
   * @remarks
   * Updates the default outbound queue of a routing profile.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRoutingProfileDefaultOutboundQueueError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRoutingProfileDefaultOutboundQueue(
    request: Operations.UpdateRoutingProfileDefaultOutboundQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateRoutingProfileDefaultOutboundQueueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/routing-profiles/{InstanceId}/{RoutingProfileId}/default-outbound-queue",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "RoutingProfileId", value: request.routingProfileId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => routingProfilesDefaultOutboundQueueRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateRoutingProfileDefaultOutboundQueueError,
      },
      options,
    );
  }

  /**
   * Update Traffic Distribution
   *
   * @remarks
   * Updates the traffic distribution for a given traffic distribution group. When you shift
   * telephony traffic, also shift agents and/or agent sign-ins to ensure they can handle the calls
   * in the other Region. If you don't shift the agents, voice calls will go to the shifted Region
   * but there won't be any agents available to receive the calls. The SignInConfig distribution is
   * available only on a default TrafficDistributionGroup (see the IsDefault parameter in the
   * TrafficDistributionGroup data type). If you call UpdateTrafficDistribution with a modified
   * SignInConfig and a non-default TrafficDistributionGroup, an InvalidRequestException is
   * returned. For more information about updating a traffic distribution group, see Update
   * telephony traffic distribution across Amazon Web Services Regions in the Connect Customer
   * Administrator Guide. Important things to know Invoke the UpdateTrafficDistribution API in the
   * region that should handle traffic.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateTrafficDistributionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTrafficDistribution(
    request: Operations.UpdateTrafficDistributionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateTrafficDistributionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/traffic-distribution/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => trafficDistributionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateTrafficDistributionError,
      },
      options,
    );
  }

  /**
   * Update User Hierarchy
   *
   * @remarks
   * Assigns the specified hierarchy group to the specified user.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateUserHierarchyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserHierarchy(
    request: Operations.UpdateUserHierarchyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateUserHierarchyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/hierarchy"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "UserId", value: request.userId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersHierarchyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateUserHierarchyError,
      },
      options,
    );
  }

  /**
   * Update User Hierarchy Structure
   *
   * @remarks
   * Updates the user hierarchy structure: add, remove, and rename user hierarchy levels.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateUserHierarchyStructureError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserHierarchyStructure(
    request: Operations.UpdateUserHierarchyStructureRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateUserHierarchyStructureError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/user-hierarchy-structure/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => userHierarchyStructureRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateUserHierarchyStructureError,
      },
      options,
    );
  }

  /**
   * Update User Phone Config
   *
   * @remarks
   * Updates the phone configuration settings for the specified user. We recommend using the
   * UpdateUserConfig API, which supports additional functionality that is not available in the
   * UpdateUserPhoneConfig API, such as voice enhancement settings and per-channel configuration for
   * auto-accept and After Contact Work (ACW) timeouts. In comparison, the UpdateUserPhoneConfig API
   * will always set the same ACW timeouts to all channels the user handles.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateUserPhoneConfigError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserPhoneConfig(
    request: Operations.UpdateUserPhoneConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateUserPhoneConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/phone-config"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "UserId", value: request.userId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersPhoneConfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateUserPhoneConfigError,
      },
      options,
    );
  }

  /**
   * Update User Proficiencies
   *
   * @remarks
   * Updates the properties associated with the proficiencies of a user.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateUserProficienciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserProficiencies(
    request: Operations.UpdateUserProficienciesRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.UpdateUserProficienciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/proficiencies"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "UserId", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersProficienciesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.UpdateUserProficienciesError,
      },
      options,
    );
  }

  /**
   * Update Workspace Theme
   *
   * @remarks
   * Updates the theme configuration for a workspace, including colors and styling.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateWorkspaceThemeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWorkspaceTheme(
    request: Operations.UpdateWorkspaceThemeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateWorkspaceThemeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{InstanceId}/{WorkspaceId}/theme"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "WorkspaceId", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesThemeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateWorkspaceThemeError,
      },
      options,
    );
  }

  /**
   * Update Workspace Visibility
   *
   * @remarks
   * Updates the visibility setting of a workspace, controlling whether it is available to all
   * users, assigned users only, or none.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateWorkspaceVisibilityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWorkspaceVisibility(
    request: Operations.UpdateWorkspaceVisibilityRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateWorkspaceVisibilityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{InstanceId}/{WorkspaceId}/visibility"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "WorkspaceId", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesVisibilityRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateWorkspaceVisibilityError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ActivateEvaluationFormRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the evaluation form. */
    evaluationFormId: string;
    body?: EvaluationFormsActivateRequest;
  };

  export class ActivateEvaluationFormError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ActivateEvaluationFormError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateApprovedOriginRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceApprovedOriginRequest;
  };

  export class AssociateApprovedOriginError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateApprovedOriginError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateBotRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceBotRequest;
  };

  export class AssociateBotError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateBotError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type AssociateContactWithUserRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the contact in this instance of Connect Customer. */
    contactId: string;
    body?: ContactsAssociateUserRequest;
  };

  export class AssociateContactWithUserError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateContactWithUserError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateDefaultVocabularyRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The language code of the vocabulary entries. For a list of languages and their corresponding
     * language codes, see What is Amazon Transcribe?
     */
    languageCode: LanguageCodeAssociateDefaultVocabulary;
    body?: DefaultVocabularyRequest;
  };

  export class AssociateDefaultVocabularyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateDefaultVocabularyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateEmailAddressAliasRequest = {
    /** The identifier of the email address. */
    emailAddressId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: EmailAddressesAssociateAliasRequest;
  };

  export class AssociateEmailAddressAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateEmailAddressAliasError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "idempotencyException", decode: { kind: "json", schema: idempotencyExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateHoursOfOperationsRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the child hours of operation. */
    hoursOfOperationId: string;
    body?: HoursOfOperationsAssociateHoursRequest;
  };

  export class AssociateHoursOfOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"conditionalOperationFailedException", ConditionalOperationFailedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateHoursOfOperationsError> = [
      {
        on: 409,
        kind: "conditionalOperationFailedException",
        decode: { kind: "json", schema: conditionalOperationFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateLambdaFunctionRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceLambdaFunctionRequest;
  };

  export class AssociateLambdaFunctionError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateLambdaFunctionError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateLexBotRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceLexBotRequest;
  };

  export class AssociateLexBotError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateLexBotError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateQueueEmailAddressesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    body?: QueuesAssociateEmailAddressesRequest;
  };

  export class AssociateQueueEmailAddressesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateQueueEmailAddressesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type AssociateQueueQuickConnectsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    body?: QueuesAssociateQuickConnectsRequest;
  };

  export class AssociateQueueQuickConnectsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateQueueQuickConnectsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type AssociateRoutingProfileQueuesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the routing profile. */
    routingProfileId: string;
    body?: RoutingProfilesAssociateQueuesRequest;
  };

  export class AssociateRoutingProfileQueuesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateRoutingProfileQueuesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateSecurityKeyRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceSecurityKeyRequest;
  };

  export class AssociateSecurityKeyError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateSecurityKeyError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateSecurityProfilesRequestParams = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: AssociateSecurityProfilesRequest;
  };

  export class AssociateSecurityProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conditionalOperationFailedException", ConditionalOperationFailedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateSecurityProfilesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "conditionalOperationFailedException",
        decode: { kind: "json", schema: conditionalOperationFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type AssociateUserProficienciesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN of the instance).
     */
    instanceId: string;
    /** The identifier of the user account. */
    userId: string;
    body?: UsersAssociateProficienciesRequest;
  };

  export class AssociateUserProficienciesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateUserProficienciesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type AssociateWorkspaceRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the workspace. */
    workspaceId: string;
    body?: WorkspacesAssociateRequest;
  };

  export class AssociateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateWorkspaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "duplicateResourceException",
        decode: { kind: "json", schema: duplicateResourceExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchCreateRelatedItemRequest = {
    body?: CasesBatchCreateRelatedItemRequest;
  };

  export class BatchCreateRelatedItemError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchCreateRelatedItemError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "casesConflictException",
        decode: { kind: "json", schema: casesConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "casesServiceQuotaExceededException",
        decode: { kind: "json", schema: casesServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type BatchGetCalculatedAttributeForProfileRequest = {
    /** The unique name of the calculated attribute. */
    calculatedAttributeName: string;
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsCalculatedAttributesBatchGetForProfilesRequest;
  };

  export class BatchGetCalculatedAttributeForProfileApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetCalculatedAttributeForProfileApiError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchGetCaseRuleRequest = {
    /** Unique identifier of a Cases domain. */
    domainId: string;
    body?: DomainsRulesBatchRequest;
  };

  export class BatchGetCaseRuleError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetCaseRuleError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type BatchGetFieldRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    body?: DomainsFieldsBatchRequest;
  };

  export class BatchGetFieldError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetFieldError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type BatchGetFlowAssociationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: FlowAssociationsBatchRequest;
  };

  export class BatchGetFlowAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetFlowAssociationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchGetProfileRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsBatchGetProfilesRequest;
  };

  export class BatchGetProfileApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetProfileApiError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchPutFieldOptionsRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** The unique identifier of a field. */
    fieldId: string;
    body?: DomainsFieldsOptionsRequest;
  };

  export class BatchPutFieldOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchPutFieldOptionsError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "casesServiceQuotaExceededException",
        decode: { kind: "json", schema: casesServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type BatchUpdateCaseRequest = {
    body?: CasesBatchUpdateCaseRequest;
  };

  export class BatchUpdateCaseError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateCaseError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "casesConflictException",
        decode: { kind: "json", schema: casesConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateAttachedFileRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The ARN of the completed voice contact to attach the file to. Only voice contacts with
     * Telephony subtype are supported. This value must be a valid ARN.
     */
    associatedResourceArn: string;
    body?: AttachedFilesFilesRequest;
  };

  export class CreateAttachedFileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAttachedFileError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateAuthCodeRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: AuthCodeRequest;
  };

  export class CreateAuthCodeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAuthCodeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreatePushNotificationRegistrationRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: PushNotificationRegistrationsRequest;
  };

  export class CreatePushNotificationRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePushNotificationRegistrationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateSegmentEstimateRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsSegmentEstimatesRequest;
  };

  export class CreateSegmentEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSegmentEstimateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateSegmentSnapshotRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the segment definition used in this snapshot request. */
    segmentDefinitionName: string;
    body?: DomainsSegmentsSnapshotsRequest;
  };

  export class CreateSegmentSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSegmentSnapshotError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateVocabularyRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: VocabularyRequest;
  };

  export class CreateVocabularyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVocabularyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeactivateEvaluationFormRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the evaluation form. */
    evaluationFormId: string;
    body?: EvaluationFormsDeactivateRequest;
  };

  export class DeactivateEvaluationFormError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeactivateEvaluationFormError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteCampaignChannelSubtypeConfigRequest = {
    id: string;
    channelSubtype: string;
  };

  export class DeleteCampaignChannelSubtypeConfigError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCampaignChannelSubtypeConfigError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type DeleteCampaignCommunicationTimeRequest = {
    id: string;
    config: string;
  };

  export class DeleteCampaignCommunicationTimeError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCampaignCommunicationTimeError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type DeleteCampaignEntryLimitsRequest = {
    id: string;
  };

  export class DeleteCampaignEntryLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCampaignEntryLimitsError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type DeletePushNotificationRegistrationRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the registration. */
    registrationId: string;
    /** The identifier of the contact within the Connect Customer instance. */
    contactId: string;
  };

  export class DeletePushNotificationRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePushNotificationRegistrationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteSessionRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the session to delete. */
    sessionId: string;
  };

  export class DeleteSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSessionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteVocabularyRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the custom vocabulary. */
    vocabularyId: string;
  };

  export class DeleteVocabularyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<
          "resourceInUseExceptionAmazonConnectServiceOperationsApi",
          ResourceInUseExceptionAmazonConnectServiceOperationsApi
        >
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVocabularyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceInUseExceptionAmazonConnectServiceOperationsApi",
        decode: { kind: "json", schema: resourceInUseExceptionAmazonConnectServiceOperationsApiSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeAuthenticationProfileRequest = {
    /** A unique identifier for the authentication profile. */
    authenticationProfileId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class DescribeAuthenticationProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuthenticationProfileError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeUserHierarchyStructureRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class DescribeUserHierarchyStructureError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeUserHierarchyStructureError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeVocabularyRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the custom vocabulary. */
    vocabularyId: string;
  };

  export class DescribeVocabularyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeVocabularyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DetectProfileObjectTypeRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsDetectObjectTypesRequest;
  };

  export class DetectProfileObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetectProfileObjectTypeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateApprovedOriginRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The domain URL of the integrated application. */
    origin: string;
    /**
     * A unique, case-sensitive identifier that you provide to ensure the idempotency of the
     * request. If not provided, the Amazon Web Services SDK populates this field. For more
     * information about idempotency, see Making retries safe with idempotent APIs.
     */
    clientToken?: string;
  };

  export class DisassociateApprovedOriginError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateApprovedOriginError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateBotRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceBotRequest;
  };

  export class DisassociateBotError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateBotError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateEmailAddressAliasRequest = {
    /** The identifier of the email address. */
    emailAddressId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: EmailAddressesDisassociateAliasRequest;
  };

  export class DisassociateEmailAddressAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateEmailAddressAliasError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateHoursOfOperationsRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the child hours of operation. */
    hoursOfOperationId: string;
    body?: HoursOfOperationsDisassociateHoursRequest;
  };

  export class DisassociateHoursOfOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"conditionalOperationFailedException", ConditionalOperationFailedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateHoursOfOperationsError> = [
      {
        on: 409,
        kind: "conditionalOperationFailedException",
        decode: { kind: "json", schema: conditionalOperationFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateLambdaFunctionRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance..
     */
    instanceId: string;
    /** The Amazon Resource Name (ARN) of the Lambda function being disassociated. */
    functionArn: string;
    /**
     * A unique, case-sensitive identifier that you provide to ensure the idempotency of the
     * request. If not provided, the Amazon Web Services SDK populates this field. For more
     * information about idempotency, see Making retries safe with idempotent APIs.
     */
    clientToken?: string;
  };

  export class DisassociateLambdaFunctionError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateLambdaFunctionError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateLexBotRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The name of the Amazon Lex bot. Maximum character limit of 50. */
    botName: string;
    /** The Amazon Web Services Region in which the Amazon Lex bot has been created. */
    lexRegion: string;
    /**
     * A unique, case-sensitive identifier that you provide to ensure the idempotency of the
     * request. If not provided, the Amazon Web Services SDK populates this field. For more
     * information about idempotency, see Making retries safe with idempotent APIs.
     */
    clientToken?: string;
  };

  export class DisassociateLexBotError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateLexBotError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateQueueEmailAddressesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    body?: QueuesDisassociateEmailAddressesRequest;
  };

  export class DisassociateQueueEmailAddressesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateQueueEmailAddressesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateQueueQuickConnectsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    body?: QueuesDisassociateQuickConnectsRequest;
  };

  export class DisassociateQueueQuickConnectsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateQueueQuickConnectsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateRoutingProfileQueuesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the routing profile. */
    routingProfileId: string;
    body?: RoutingProfilesDisassociateQueuesRequest;
  };

  export class DisassociateRoutingProfileQueuesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateRoutingProfileQueuesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateSecurityKeyRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The existing association identifier that uniquely identifies the resource type and storage
     * config for the given instance ID.
     */
    associationId: string;
    /**
     * A unique, case-sensitive identifier that you provide to ensure the idempotency of the
     * request. If not provided, the Amazon Web Services SDK populates this field. For more
     * information about idempotency, see Making retries safe with idempotent APIs.
     */
    clientToken?: string;
  };

  export class DisassociateSecurityKeyError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateSecurityKeyError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateSecurityProfilesRequestParams = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: DisassociateSecurityProfilesRequest;
  };

  export class DisassociateSecurityProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conditionalOperationFailedException", ConditionalOperationFailedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateSecurityProfilesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "conditionalOperationFailedException",
        decode: { kind: "json", schema: conditionalOperationFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DisassociateUserProficienciesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the user account. */
    userId: string;
    body?: UsersDisassociateProficienciesRequest;
  };

  export class DisassociateUserProficienciesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateUserProficienciesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateWorkspaceRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the workspace. */
    workspaceId: string;
    body?: WorkspacesDisassociateRequest;
  };

  export class DisassociateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateWorkspaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type EvaluateSessionRequestParams = {
    xAmzTarget: XAmzTargetAmazonConnectServiceOperationsApi;
  };

  export class EvaluateSessionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EvaluateSessionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetCampaignStateRequest = {
    id: string;
  };

  export class GetCampaignStateError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCampaignStateError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type GetCampaignState1Request = {
    id: string;
  };

  export class GetCampaignState1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCampaignState1Error> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type GetCampaignStateBatchRequest = {
    body?: CampaignsStateRequest;
  };

  export class GetCampaignStateBatchError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCampaignStateBatchError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type GetCampaignStateBatch1Request = {
    body?: V2CampaignsStateRequest;
  };

  export class GetCampaignStateBatch1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCampaignStateBatch1Error> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type GetCaseAuditEventsRequest = {
    /** A unique identifier of the case. */
    caseId: string;
    /** The unique identifier of the Cases domain. */
    domainId: string;
    body?: DomainsCasesAuditHistoryRequest;
  };

  export class GetCaseAuditEventsError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCaseAuditEventsError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetCaseEventConfigurationRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
  };

  export class GetCaseEventConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCaseEventConfigurationError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetCrossRegionRoutingRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class GetCrossRegionRoutingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCrossRegionRoutingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetEffectiveHoursOfOperationsRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier for the hours of operation. */
    hoursOfOperationId: string;
    /** The date from when the hours of operation are listed. */
    fromDate: string;
    /** The date until when the hours of operation are listed. */
    toDate: string;
  };

  export class GetEffectiveHoursOfOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEffectiveHoursOfOperationsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetEvaluationFormValidationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the evaluation form. */
    evaluationFormId: string;
    /** The version of the evaluation form to retrieve validation results for. */
    version?: number;
  };

  export class GetEvaluationFormValidationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEvaluationFormValidationError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetMatchesRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class GetMatchesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMatchesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetMergeCasesStatusRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /**
     * The unique identifier of the case. This can be the primary case or the secondary case of a
     * merge.
     */
    caseId: string;
  };

  export class GetMergeCasesStatusError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMergeCasesStatusError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetObjectTypeAttributeStatisticsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the domain object type. */
    objectTypeName: string;
    /** The attribute name. */
    attributeName: string;
  };

  export class GetObjectTypeAttributeStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetObjectTypeAttributeStatisticsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetProfileHistoryRecordRequest = {
    /** The unique name of the domain for which to return a profile history record. */
    domainName: string;
    /** The unique identifier of the profile for which to return a history record. */
    profileId: string;
    /** The unique identifier of the profile history record to return. */
    id: string;
  };

  export class GetProfileHistoryRecordError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProfileHistoryRecordError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetProfileRecommendationsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique identifier of the profile for which to retrieve recommendations. */
    profileId: string;
    body?: DomainsProfilesRecommendationsRequest;
  };

  export class GetProfileRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProfileRecommendationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetPromptFileRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A unique identifier for the prompt. */
    promptId: string;
  };

  export class GetPromptFileError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPromptFileError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetSegmentEstimateRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The query Id passed by a previous CreateSegmentEstimate operation. */
    estimateId: string;
  };

  export class GetSegmentEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSegmentEstimateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetSegmentMembershipRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The Id of the wanted segment. Needs to be a valid, and existing segment Id. */
    segmentDefinitionName: string;
    body?: DomainsSegmentsMembershipRequest;
  };

  export class GetSegmentMembershipError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSegmentMembershipError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetSegmentSnapshotRequest = {
    /** The unique identifier of the domain. */
    domainName: string;
    /** The unique name of the segment definition. */
    segmentDefinitionName: string;
    /** The unique identifier of the segment snapshot. */
    snapshotId: string;
  };

  export class GetSegmentSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSegmentSnapshotError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetSimilarProfilesRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The pagination token from the previous GetSimilarProfiles API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
    body?: DomainsMatchesRequest;
  };

  export class GetSimilarProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSimilarProfilesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetTestCaseExecutionSummaryRequest = {
    /** The identifier of the Amazon Connect instance. */
    instanceId: string;
    /** The identifier of the test case. */
    testCaseId: string;
    /** The identifier of the test case execution. */
    testCaseExecutionId: string;
  };

  export class GetTestCaseExecutionSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTestCaseExecutionSummaryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetTrafficDistributionRequest = {
    /**
     * The identifier of the traffic distribution group. This can be the ID or the ARN if the API is
     * being called in the Region where the traffic distribution group was created. The ARN must be
     * provided if the call is from the replicated Region.
     */
    id: string;
  };

  export class GetTrafficDistributionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTrafficDistributionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetUploadJobPathRequest = {
    /** The unique name of the domain containing the upload job. */
    domainName: string;
    /**
     * The unique identifier of the upload job to retrieve the upload path for. This is generated
     * from the CreateUploadJob API.
     */
    jobId: string;
  };

  export class GetUploadJobPathError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUploadJobPathError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetWorkflowStepsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** Unique identifier for the workflow. */
    workflowId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class GetWorkflowStepsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkflowStepsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListAnalyticsDataLakeDataSetsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListAnalyticsDataLakeDataSetsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnalyticsDataLakeDataSetsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListApprovedOriginsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListApprovedOriginsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApprovedOriginsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListAuthenticationProfilesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListAuthenticationProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuthenticationProfilesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListBotsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The version of Amazon Lex or Amazon Lex V2. */
    lexVersion: LexVersion;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListBotsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBotsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListCampaignsRequest = {
    body?: CampaignsSummaryRequest;
  };

  export class ListCampaignsError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCampaignsError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type ListCampaigns1Request = {
    body?: V2CampaignsSummaryRequest;
  };

  export class ListCampaigns1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCampaigns1Error> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type ListCaseRulesRequest = {
    /** Unique identifier of a Cases domain. */
    domainId: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListCaseRulesError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCaseRulesError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListCasesForContactRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    body?: DomainsListCasesForContactRequest;
  };

  export class ListCasesForContactError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCasesForContactError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListChildHoursOfOperationsRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the parent hours of operation. */
    hoursOfOperationId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListChildHoursOfOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListChildHoursOfOperationsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListContactFlowAliasesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListContactFlowAliasesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactFlowAliasesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListContactFlowModuleAliasesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow module. */
    contactFlowModuleId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListContactFlowModuleAliasesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactFlowModuleAliasesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListContactFlowModulesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /** The state of the flow module. */
    state?: StateListContactFlowModules;
  };

  export class ListContactFlowModulesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactFlowModulesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListDefaultVocabulariesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: DefaultVocabularySummaryRequest;
  };

  export class ListDefaultVocabulariesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDefaultVocabulariesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListEntitySecurityProfilesRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: EntitySecurityProfilesSummaryRequest;
  };

  export class ListEntitySecurityProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEntitySecurityProfilesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListEvaluationFormAiVersionsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The contact interaction type for the evaluation form. */
    contactInteractionType: ContactInteractionTypeListEvaluationFormAiVersions;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListEvaluationFormAiVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEvaluationFormAiVersionsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListFieldOptionsRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** The unique identifier of a field. */
    fieldId: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** A list of FieldOption values to filter on for ListFieldOptions. */
    values?: string[];
  };

  export class ListFieldOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFieldOptionsError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListFieldsRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListFieldsError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFieldsError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListFlowAssociationsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A valid resource type. */
    resourceType?: ResourceTypeListFlowAssociations;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListFlowAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFlowAssociationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListInstanceStorageConfigsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A valid resource type. */
    resourceType: ResourceTypeListInstanceStorageConfigs;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListInstanceStorageConfigsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInstanceStorageConfigsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListLambdaFunctionsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListLambdaFunctionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLambdaFunctionsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListLayoutsRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListLayoutsError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLayoutsError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListLexBotsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /**
     * The maximum number of results to return per page. If no value is specified, the default is
     * 10.
     */
    maxResults?: number;
  };

  export class ListLexBotsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLexBotsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListPhoneNumbersRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The type of phone number. We recommend using ListPhoneNumbersV2 to return phone number types.
     * While ListPhoneNumbers returns number types UIFN, SHARED, THIRD_PARTY_TF, and
     * THIRD_PARTY_DID, it incorrectly lists them as TOLL_FREE or DID.
     */
    phoneNumberTypes?: PhoneNumberTypeListPhoneNumbers[];
    /** The ISO country code. */
    phoneNumberCountryCodes?: PhoneNumberCountryCodeListPhoneNumbers[];
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListPhoneNumbersError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPhoneNumbersError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListPromptsRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListPromptsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPromptsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListQueuesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The type of queue. */
    queueTypes?: QueueTypeListQueues[];
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListQueuesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueuesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListRealtimeContactAnalysisSegmentsRequest = {
    body?: RealtimeContactAnalysisAnalysisSegmentsRequest;
  };

  export class ListRealtimeContactAnalysisSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"contactLensAccessDeniedException", ContactLensAccessDeniedException>
      | Declared<"contactLensInternalServiceException", ContactLensInternalServiceException>
      | Declared<"contactLensInvalidRequestException", ContactLensInvalidRequestException>
      | Declared<"contactLensResourceNotFoundException", ContactLensResourceNotFoundException>
      | Declared<"contactLensThrottlingException", ContactLensThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRealtimeContactAnalysisSegmentsError> = [
      {
        on: 403,
        kind: "contactLensAccessDeniedException",
        decode: { kind: "json", schema: contactLensAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "contactLensInternalServiceException",
        decode: { kind: "json", schema: contactLensInternalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "contactLensInvalidRequestException",
        decode: { kind: "json", schema: contactLensInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "contactLensResourceNotFoundException",
        decode: { kind: "json", schema: contactLensResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "contactLensThrottlingException",
        decode: { kind: "json", schema: contactLensThrottlingExceptionSchema },
      },
    ];
  }

  export type ListRecommenderRecipesRequest = {
    /**
     * The maximum number of recommender recipes to return in the response. The default value is
     * 100.
     */
    maxResults?: number;
    /**
     * A token received from a previous ListRecommenderRecipes call to retrieve the next page of
     * results.
     */
    nextToken?: string;
  };

  export class ListRecommenderRecipesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecommenderRecipesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListReplicationFindingsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can provide either the instance ID or
     * the full instance ARN. You can find the instance ID in the Amazon Resource Name (ARN) of the
     * instance.
     */
    instanceId: string;
    /**
     * The type of resource to list replication findings for. The following values are currently
     * supported: AGENT, AGENT_GROUP, AGENT_GROUP_LEVEL, AGENT_STATE, ATTRIBUTE, CONTACT_FLOW,
     * DATA_TABLE, DATA_TABLE_ATTRIBUTE, DATA_TABLE_RECORD, DATA_TABLE_VALUE, FLOW_MODULE,
     * FLOW_MODULE_ALIAS, FLOW_MODULE_VERSION, METRIC, NOTIFICATION, OPERATING_HOURS, PHONE_NUMBER,
     * PROMPT, QUEUE, REPORT, ROUTING_PROFILE, SECURITY_PROFILE, TASK_TEMPLATE, TEST_CASE,
     * TRANSFER_DESTINATION, VIEW, and WORKSPACE. Additional resource types can be supported over
     * time. Specifying a value that is not currently supported returns an In
     */
    resourceType: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListReplicationFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReplicationFindingsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListRoutingProfileManualAssignmentQueuesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the routing profile. */
    routingProfileId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListRoutingProfileManualAssignmentQueuesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRoutingProfileManualAssignmentQueuesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListRoutingProfilesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListRoutingProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRoutingProfilesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListSecurityKeysRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListSecurityKeysError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityKeysError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListSecurityProfileAiAgentsRequest = {
    /** The identifier for the security profle. */
    securityProfileId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListSecurityProfileAiAgentsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityProfileAiAgentsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListSecurityProfileApplicationsRequest = {
    /** The identifier for the security profle. */
    securityProfileId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListSecurityProfileApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityProfileApplicationsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListSecurityProfileFlowModulesRequest = {
    /** The identifier for the security profile. */
    securityProfileId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListSecurityProfileFlowModulesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityProfileFlowModulesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListSecurityProfilePermissionsRequest = {
    /** The identifier for the security profle. */
    securityProfileId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListSecurityProfilePermissionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityProfilePermissionsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListSecurityProfilesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListSecurityProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityProfilesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListSegmentSubscriptionEventsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the segment definition. */
    segmentDefinitionName: string;
    /** The maximum number of events to return per page. */
    maxResults?: number;
    /** The pagination token from the previous call to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListSegmentSubscriptionEventsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSegmentSubscriptionEventsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListTemplatesRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** A list of status values to filter on. */
    status?: string[];
  };

  export class ListTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTemplatesError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListTestCaseExecutionRecordsRequest = {
    /** The identifier of the Amazon Connect instance. */
    instanceId: string;
    /** The identifier of the test case. */
    testCaseId: string;
    /** The identifier of the test case execution. */
    testCaseExecutionId: string;
    /** Filter execution records by status. */
    status?: StatusInitiated;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListTestCaseExecutionRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTestCaseExecutionRecordsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListTestCaseExecutionsRequest = {
    /** The identifier of the Amazon Connect instance. */
    instanceId: string;
    /** Filter executions by test case identifier. */
    testCaseId?: string;
    /** Filter executions by test case name. */
    testCaseName?: string;
    /** Filter executions that started after this time. */
    startTime?: number;
    /** Filter executions that started before this time. */
    endTime?: number;
    /** Filter executions by status. */
    status?: StatusInitiated;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListTestCaseExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTestCaseExecutionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListTestCasesRequest = {
    /** The identifier of the Amazon Connect instance. */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListTestCasesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTestCasesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListTrafficDistributionGroupsRequest = {
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId?: string;
  };

  export class ListTrafficDistributionGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTrafficDistributionGroupsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListUserHierarchyGroupsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListUserHierarchyGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUserHierarchyGroupsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListUserProficienciesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the user account. */
    userId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListUserProficienciesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUserProficienciesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListUsersRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListUsersError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUsersError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type OptOutSpeakerRequestParams = {
    xAmzTarget: XAmzTargetOptOutSpeaker;
  };

  export class OptOutSpeakerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OptOutSpeakerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PauseCampaignRequest = {
    id: string;
  };

  export class PauseCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PauseCampaignError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type PauseCampaign1Request = {
    id: string;
  };

  export class PauseCampaign1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PauseCampaign1Error> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type PutCaseEventConfigurationRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    body?: GetCaseEventConfigurationResponse;
  };

  export class PutCaseEventConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutCaseEventConfigurationError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "casesConflictException",
        decode: { kind: "json", schema: casesConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PutDialRequestBatchRequest = {
    id: string;
    body?: CampaignsDialRequestsRequest;
  };

  export class PutDialRequestBatchError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutDialRequestBatchError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type PutOutboundRequestBatchRequest = {
    id: string;
    body?: V2CampaignsOutboundRequestsRequest;
  };

  export class PutOutboundRequestBatchError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutOutboundRequestBatchError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type PutProfileOutboundRequestBatchRequest = {
    id: string;
    body?: V2CampaignsProfileOutboundRequestsRequest;
  };

  export class PutProfileOutboundRequestBatchError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutProfileOutboundRequestBatchError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type ReplicateInstanceRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance. You can provide the InstanceId, or the entire ARN.
     */
    instanceId: string;
    body?: InstanceReplicateRequest;
  };

  export class ReplicateInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReplicateInstanceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ResumeCampaignRequest = {
    id: string;
  };

  export class ResumeCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResumeCampaignError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type ResumeCampaign1Request = {
    id: string;
  };

  export class ResumeCampaign1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResumeCampaign1Error> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type SearchAgentStatusesRequestParams = {
    body?: SearchAgentStatusesRequest;
  };

  export class SearchAgentStatusesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchAgentStatusesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchAllRelatedItemsRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    body?: DomainsRelatedItemsSearchRequest;
  };

  export class SearchAllRelatedItemsError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchAllRelatedItemsError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type SearchCasesRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    body?: DomainsCasesSearchRequest;
  };

  export class SearchCasesError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchCasesError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type SearchContactEvaluationsRequestParams = {
    body?: SearchContactEvaluationsRequest;
  };

  export class SearchContactEvaluationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchContactEvaluationsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchContactFlowModulesRequestParams = {
    body?: SearchContactFlowModulesRequest;
  };

  export class SearchContactFlowModulesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchContactFlowModulesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchContactFlowsRequestParams = {
    body?: SearchContactFlowsRequest;
  };

  export class SearchContactFlowsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchContactFlowsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchDataTablesRequestParams = {
    body?: SearchDataTablesRequest;
  };

  export class SearchDataTablesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchDataTablesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchEmailAddressesRequestParams = {
    body?: SearchEmailAddressesRequest;
  };

  export class SearchEmailAddressesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchEmailAddressesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchEvaluationFormsRequestParams = {
    body?: SearchEvaluationFormsRequest;
  };

  export class SearchEvaluationFormsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchEvaluationFormsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchHoursOfOperationOverridesRequestParams = {
    body?: SearchHoursOfOperationOverridesRequest;
  };

  export class SearchHoursOfOperationOverridesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchHoursOfOperationOverridesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchHoursOfOperationsRequestParams = {
    body?: SearchHoursOfOperationsRequest;
  };

  export class SearchHoursOfOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchHoursOfOperationsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchMetricsRequestParams = {
    body?: SearchMetricsRequest;
  };

  export class SearchMetricsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchMetricsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchNotificationsRequestParams = {
    body?: SearchNotificationsRequest;
  };

  export class SearchNotificationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchNotificationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchPredefinedAttributesRequestParams = {
    body?: SearchPredefinedAttributesRequest;
  };

  export class SearchPredefinedAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchPredefinedAttributesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchPromptsRequestParams = {
    body?: SearchPromptsRequest;
  };

  export class SearchPromptsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchPromptsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchQueuesRequestParams = {
    body?: SearchQueuesRequest;
  };

  export class SearchQueuesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchQueuesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchQuickConnectsRequestParams = {
    body?: SearchQuickConnectsRequest;
  };

  export class SearchQuickConnectsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchQuickConnectsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchRecommendationsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsRecommendationsRequest;
  };

  export class SearchRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchRecommendationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchRelatedItemsRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** A unique identifier of the case. */
    caseId: string;
    body?: DomainsCasesRelatedItemsSearchRequest;
  };

  export class SearchRelatedItemsError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchRelatedItemsError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type SearchResourceTagsRequestParams = {
    body?: SearchResourceTagsRequest;
  };

  export class SearchResourceTagsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchResourceTagsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchRoutingProfilesRequestParams = {
    body?: SearchRoutingProfilesRequest;
  };

  export class SearchRoutingProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchRoutingProfilesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchRulesRequestParams = {
    body?: SearchRulesRequest;
  };

  export class SearchRulesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchRulesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchSecurityProfilesRequestParams = {
    body?: SearchSecurityProfilesRequest;
  };

  export class SearchSecurityProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchSecurityProfilesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchTestCasesRequestParams = {
    body?: SearchTestCasesRequest;
  };

  export class SearchTestCasesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchTestCasesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchUserHierarchyGroupsRequestParams = {
    body?: SearchUserHierarchyGroupsRequest;
  };

  export class SearchUserHierarchyGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchUserHierarchyGroupsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchUsersRequestParams = {
    body?: SearchUsersRequest;
  };

  export class SearchUsersError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchUsersError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchViewsRequestParams = {
    body?: SearchViewsRequest;
  };

  export class SearchViewsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchViewsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchVocabulariesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: VocabularySummaryRequest;
  };

  export class SearchVocabulariesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchVocabulariesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchWorkspaceAssociationsRequestParams = {
    body?: SearchWorkspaceAssociationsRequest;
  };

  export class SearchWorkspaceAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchWorkspaceAssociationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchWorkspacesRequestParams = {
    body?: SearchWorkspacesRequest;
  };

  export class SearchWorkspacesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchWorkspacesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SendChatIntegrationEventRequest = {
    body?: ChatIntegrationEventRequest;
  };

  export class SendChatIntegrationEventError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendChatIntegrationEventError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SendOutboundEmailRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceOutboundEmailRequest;
  };

  export class SendOutboundEmailError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendOutboundEmailError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "idempotencyException", decode: { kind: "json", schema: idempotencyExceptionSchema } },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SendOutboundWebNotificationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceOutboundWebNotificationRequest;
  };

  export class SendOutboundWebNotificationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendOutboundWebNotificationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartEvaluationFormValidationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the evaluation form. */
    evaluationFormId: string;
    body?: EvaluationFormsValidateRequest;
  };

  export class StartEvaluationFormValidationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartEvaluationFormValidationError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartMergeCasesRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /**
     * The unique identifier of the primary case. The primary case remains active and receives the
     * merged field values and related items. The cases can use different templates, and the primary
     * case keeps its template.
     */
    caseId: string;
    body?: DomainsCasesMergeRequest;
  };

  export class StartMergeCasesError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartMergeCasesError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "casesConflictException",
        decode: { kind: "json", schema: casesConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "casesServiceQuotaExceededException",
        decode: { kind: "json", schema: casesServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartTestCaseExecutionRequest = {
    /** The identifier of the Amazon Connect instance. */
    instanceId: string;
    /** The identifier of the test case to execute. */
    testCaseId: string;
    body?: TestCasesStartExecutionRequest;
  };

  export class StartTestCaseExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartTestCaseExecutionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StopTestCaseExecutionRequest = {
    /** The identifier of the Amazon Connect instance. */
    instanceId: string;
    /** The identifier of the test case execution to stop. */
    testCaseExecutionId: string;
    /** The identifier of the test case. */
    testCaseId: string;
    body?: TestCasesTestCaseExecutionIdStopExecutionRequest;
  };

  export class StopTestCaseExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopTestCaseExecutionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SubmitContactEvaluationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A unique identifier for the contact evaluation. */
    evaluationId: string;
    body?: ContactEvaluationsSubmitRequest;
  };

  export class SubmitContactEvaluationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubmitContactEvaluationError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateAuthenticationProfileRequest = {
    /** A unique identifier for the authentication profile. */
    authenticationProfileId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: AuthenticationProfilesRequest;
  };

  export class UpdateAuthenticationProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAuthenticationProfileError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateCampaignChannelSubtypeConfigRequest = {
    id: string;
    body?: V2CampaignsChannelSubtypeConfigRequest;
  };

  export class UpdateCampaignChannelSubtypeConfigError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignChannelSubtypeConfigError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCampaignCommunicationTimeRequest = {
    id: string;
    body?: V2CampaignsCommunicationTimeRequest;
  };

  export class UpdateCampaignCommunicationTimeError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignCommunicationTimeError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCampaignDialerConfigRequest = {
    id: string;
    body?: CampaignsDialerConfigRequest;
  };

  export class UpdateCampaignDialerConfigError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignDialerConfigError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCampaignEntryLimitsRequest = {
    id: string;
    body?: V2CampaignsEntryLimitsRequest;
  };

  export class UpdateCampaignEntryLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignEntryLimitsError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCampaignFlowAssociationRequest = {
    id: string;
    body?: V2CampaignsFlowRequest;
  };

  export class UpdateCampaignFlowAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignFlowAssociationError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCampaignOutboundCallConfigRequest = {
    id: string;
    body?: CampaignsOutboundCallConfigRequest;
  };

  export class UpdateCampaignOutboundCallConfigError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignOutboundCallConfigError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCampaignScheduleRequest = {
    id: string;
    body?: V2CampaignsScheduleRequest;
  };

  export class UpdateCampaignScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignScheduleError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCampaignSourceRequest = {
    id: string;
    body?: V2CampaignsSourceRequest;
  };

  export class UpdateCampaignSourceError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignSourceError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateContactRoutingDataRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the contact in this instance of Connect Customer. */
    contactId: string;
    body?: ContactsRoutingDataRequest;
  };

  export class UpdateContactRoutingDataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidActiveRegionException", InvalidActiveRegionException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactRoutingDataError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidActiveRegionException",
        decode: { kind: "json", schema: invalidActiveRegionExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateCrossRegionRoutingRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: CrossRegionRoutingRequest;
  };

  export class UpdateCrossRegionRoutingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCrossRegionRoutingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateOutboundEmailContactMessageRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the contact in this instance of Connect Customer. */
    contactId: string;
    body?: InstancesContactsOutboundEmailMessageRequest;
  };

  export class UpdateOutboundEmailContactMessageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOutboundEmailContactMessageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateQueueMaxContactsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    body?: QueuesMaxContactsRequest;
  };

  export class UpdateQueueMaxContactsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQueueMaxContactsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateQueueOutboundCallerConfigRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    body?: QueuesOutboundCallerConfigRequest;
  };

  export class UpdateQueueOutboundCallerConfigError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQueueOutboundCallerConfigError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateQueueOutboundEmailConfigRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    body?: QueuesOutboundEmailConfigRequest;
  };

  export class UpdateQueueOutboundEmailConfigError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conditionalOperationFailedException", ConditionalOperationFailedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQueueOutboundEmailConfigError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "conditionalOperationFailedException",
        decode: { kind: "json", schema: conditionalOperationFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateQueueStatusRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    body?: QueuesStatusRequest;
  };

  export class UpdateQueueStatusError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQueueStatusError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateRoutingProfileAgentAvailabilityTimerRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the routing profile. */
    routingProfileId: string;
    body?: RoutingProfilesAgentAvailabilityTimerRequest;
  };

  export class UpdateRoutingProfileAgentAvailabilityTimerError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRoutingProfileAgentAvailabilityTimerError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateRoutingProfileConcurrencyRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the routing profile. */
    routingProfileId: string;
    body?: RoutingProfilesConcurrencyRequest;
  };

  export class UpdateRoutingProfileConcurrencyError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRoutingProfileConcurrencyError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateRoutingProfileDefaultOutboundQueueRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the routing profile. */
    routingProfileId: string;
    body?: RoutingProfilesDefaultOutboundQueueRequest;
  };

  export class UpdateRoutingProfileDefaultOutboundQueueError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRoutingProfileDefaultOutboundQueueError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateTrafficDistributionRequest = {
    /**
     * The identifier of the traffic distribution group. This can be the ID or the ARN if the API is
     * being called in the Region where the traffic distribution group was created. The ARN must be
     * provided if the call is from the replicated Region.
     */
    id: string;
    body?: TrafficDistributionRequest;
  };

  export class UpdateTrafficDistributionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTrafficDistributionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateUserHierarchyRequest = {
    /** The identifier of the user account. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UsersHierarchyRequest;
  };

  export class UpdateUserHierarchyError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserHierarchyError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateUserHierarchyStructureRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UserHierarchyStructureRequest;
  };

  export class UpdateUserHierarchyStructureError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<
          "resourceInUseExceptionAmazonConnectServiceOperationsApi",
          ResourceInUseExceptionAmazonConnectServiceOperationsApi
        >
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserHierarchyStructureError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceInUseExceptionAmazonConnectServiceOperationsApi",
        decode: { kind: "json", schema: resourceInUseExceptionAmazonConnectServiceOperationsApiSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateUserPhoneConfigRequest = {
    /** The identifier of the user account. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UsersPhoneConfigRequest;
  };

  export class UpdateUserPhoneConfigError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserPhoneConfigError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateUserProficienciesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the user account. */
    userId: string;
    body?: UsersProficienciesRequest;
  };

  export class UpdateUserProficienciesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserProficienciesError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateWorkspaceThemeRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the workspace. */
    workspaceId: string;
    body?: WorkspacesThemeRequest;
  };

  export class UpdateWorkspaceThemeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkspaceThemeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateWorkspaceVisibilityRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the workspace. */
    workspaceId: string;
    body?: WorkspacesVisibilityRequest;
  };

  export class UpdateWorkspaceVisibilityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkspaceVisibilityError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
