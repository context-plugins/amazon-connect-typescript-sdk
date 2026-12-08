import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AgentStatusApi } from "./resources/agent-status-api.js";
import { AgentStatuses } from "./resources/agent-statuses.js";
import { Alias } from "./resources/alias.js";
import { Applications } from "./resources/applications.js";
import { Association } from "./resources/association.js";
import { AttachedFilesConfigurations } from "./resources/attached-files-configurations.js";
import { AttachedFiles } from "./resources/attached-files.js";
import { Attributes } from "./resources/attributes.js";
import { Authentication } from "./resources/authentication.js";
import { CalculatedAttributes } from "./resources/calculated-attributes.js";
import { Campaigns } from "./resources/campaigns.js";
import { CaseRules } from "./resources/case-rules.js";
import { Cases } from "./resources/cases.js";
import { CommunicationLimitsApi } from "./resources/communication-limits-api.js";
import { Config } from "./resources/config.js";
import { ContactEvaluations } from "./resources/contact-evaluations.js";
import { ContactFlowModules } from "./resources/contact-flow-modules.js";
import { ContactFlows } from "./resources/contact-flows.js";
import { Contacts } from "./resources/contacts.js";
import { Content } from "./resources/content.js";
import { DataTables } from "./resources/data-tables.js";
import { Dataintegrations } from "./resources/dataintegrations.js";
import { DomainApi } from "./resources/domain-api.js";
import { DomainObjectTypes } from "./resources/domain-object-types.js";
import { Domains } from "./resources/domains.js";
import { EmailAddresses } from "./resources/email-addresses.js";
import { EvaluationForms } from "./resources/evaluation-forms.js";
import { EventStreams } from "./resources/event-streams.js";
import { EventTriggers } from "./resources/event-triggers.js";
import { Eventintegrations } from "./resources/eventintegrations.js";
import { ExtractionDefinitions } from "./resources/extraction-definitions.js";
import { Fields } from "./resources/fields.js";
import { FlowAssociations } from "./resources/flow-associations.js";
import { FraudsterApi } from "./resources/fraudster-api.js";
import { FraudsterRegistrationJobApi } from "./resources/fraudster-registration-job-api.js";
import { HoursOfOperations } from "./resources/hours-of-operations.js";
import { IdentityResolutionJobs } from "./resources/identity-resolution-jobs.js";
import { Instances } from "./resources/instances.js";
import { IntegrationAssociations } from "./resources/integration-associations.js";
import { Integrations } from "./resources/integrations.js";
import { Layouts } from "./resources/layouts.js";
import { Media } from "./resources/media.js";
import { Metadata } from "./resources/metadata.js";
import { Metrics } from "./resources/metrics.js";
import { NameApi } from "./resources/name-api.js";
import { Notifications } from "./resources/notifications.js";
import { ObjectTypes } from "./resources/object-types.js";
import { Onboarding } from "./resources/onboarding.js";
import { Operations } from "./resources/operations.js";
import { Overrides } from "./resources/overrides.js";
import { Pages } from "./resources/pages.js";
import { Participant } from "./resources/participant.js";
import { PhoneNumber } from "./resources/phone-number.js";
import { PredefinedAttributes } from "./resources/predefined-attributes.js";
import { Profiles } from "./resources/profiles.js";
import { Prompts } from "./resources/prompts.js";
import { Queues } from "./resources/queues.js";
import { QuickConnects } from "./resources/quick-connects.js";
import { RecommenderFilters } from "./resources/recommender-filters.js";
import { RecommenderSchemas } from "./resources/recommender-schemas.js";
import { Recommenders } from "./resources/recommenders.js";
import { RelatedItems } from "./resources/related-items.js";
import { RoutingProfiles } from "./resources/routing-profiles.js";
import { Rules } from "./resources/rules.js";
import { SecurityProfiles } from "./resources/security-profiles.js";
import { SegmentDefinitions } from "./resources/segment-definitions.js";
import { SegmentStreams } from "./resources/segment-streams.js";
import { SpeakerApi } from "./resources/speaker-api.js";
import { SpeakerEnrollmentJobApi } from "./resources/speaker-enrollment-job-api.js";
import { Start } from "./resources/start.js";
import { Stop } from "./resources/stop.js";
import { StorageConfig } from "./resources/storage-config.js";
import { Subscriptions } from "./resources/subscriptions.js";
import { Tags } from "./resources/tags.js";
import { TaskApi } from "./resources/task-api.js";
import { Templates } from "./resources/templates.js";
import { TestCases } from "./resources/test-cases.js";
import { TrafficDistributionGroupApi } from "./resources/traffic-distribution-group-api.js";
import { UploadJobs } from "./resources/upload-jobs.js";
import { UseCases } from "./resources/use-cases.js";
import { UserHierarchyGroups } from "./resources/user-hierarchy-groups.js";
import { Users } from "./resources/users.js";
import { Values } from "./resources/values.js";
import { Version } from "./resources/version.js";
import { Views } from "./resources/views.js";
import { WatchlistApi } from "./resources/watchlist-api.js";
import { Workflows } from "./resources/workflows.js";
import { Workspaces } from "./resources/workspaces.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Connect Service. 4 operation(s).
 */
export class AmazonConnectClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #agentStatusApi?: AgentStatusApi;
  #agentStatuses?: AgentStatuses;
  #alias?: Alias;
  #applications?: Applications;
  #association?: Association;
  #attachedFiles?: AttachedFiles;
  #attachedFilesConfigurations?: AttachedFilesConfigurations;
  #attributes?: Attributes;
  #authentication?: Authentication;
  #calculatedAttributes?: CalculatedAttributes;
  #campaigns?: Campaigns;
  #caseRules?: CaseRules;
  #cases?: Cases;
  #communicationLimitsApi?: CommunicationLimitsApi;
  #config?: Config;
  #contactEvaluations?: ContactEvaluations;
  #contactFlowModules?: ContactFlowModules;
  #contactFlows?: ContactFlows;
  #contacts?: Contacts;
  #content?: Content;
  #dataTables?: DataTables;
  #dataintegrations?: Dataintegrations;
  #domainApi?: DomainApi;
  #domainObjectTypes?: DomainObjectTypes;
  #domains?: Domains;
  #emailAddresses?: EmailAddresses;
  #evaluationForms?: EvaluationForms;
  #eventStreams?: EventStreams;
  #eventTriggers?: EventTriggers;
  #eventintegrations?: Eventintegrations;
  #extractionDefinitions?: ExtractionDefinitions;
  #fields?: Fields;
  #flowAssociations?: FlowAssociations;
  #fraudsterApi?: FraudsterApi;
  #fraudsterRegistrationJobApi?: FraudsterRegistrationJobApi;
  #hoursOfOperations?: HoursOfOperations;
  #identityResolutionJobs?: IdentityResolutionJobs;
  #instances?: Instances;
  #integrationAssociations?: IntegrationAssociations;
  #integrations?: Integrations;
  #layouts?: Layouts;
  #media?: Media;
  #metadata?: Metadata;
  #metrics?: Metrics;
  #nameApi?: NameApi;
  #notifications?: Notifications;
  #objectTypes?: ObjectTypes;
  #onboarding?: Onboarding;
  #operations?: Operations;
  #overrides?: Overrides;
  #pages?: Pages;
  #participant?: Participant;
  #phoneNumber?: PhoneNumber;
  #predefinedAttributes?: PredefinedAttributes;
  #profiles?: Profiles;
  #prompts?: Prompts;
  #queues?: Queues;
  #quickConnects?: QuickConnects;
  #recommenderFilters?: RecommenderFilters;
  #recommenderSchemas?: RecommenderSchemas;
  #recommenders?: Recommenders;
  #relatedItems?: RelatedItems;
  #routingProfiles?: RoutingProfiles;
  #rules?: Rules;
  #securityProfiles?: SecurityProfiles;
  #segmentDefinitions?: SegmentDefinitions;
  #segmentStreams?: SegmentStreams;
  #speakerApi?: SpeakerApi;
  #speakerEnrollmentJobApi?: SpeakerEnrollmentJobApi;
  #start?: Start;
  #stop?: Stop;
  #storageConfig?: StorageConfig;
  #subscriptions?: Subscriptions;
  #tags?: Tags;
  #taskApi?: TaskApi;
  #templates?: Templates;
  #testCases?: TestCases;
  #trafficDistributionGroupApi?: TrafficDistributionGroupApi;
  #uploadJobs?: UploadJobs;
  #useCases?: UseCases;
  #userHierarchyGroups?: UserHierarchyGroups;
  #users?: Users;
  #values?: Values;
  #version?: Version;
  #views?: Views;
  #watchlistApi?: WatchlistApi;
  #workflows?: Workflows;
  #workspaces?: Workspaces;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CONNECT_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonConnectClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get agentStatusApi(): AgentStatusApi {
    return (this.#agentStatusApi ??= new AgentStatusApi(this.#rawClient, this.#servers, this.#auth));
  }

  get agentStatuses(): AgentStatuses {
    return (this.#agentStatuses ??= new AgentStatuses(this.#rawClient, this.#servers, this.#auth));
  }

  get alias(): Alias {
    return (this.#alias ??= new Alias(this.#rawClient, this.#servers, this.#auth));
  }

  get applications(): Applications {
    return (this.#applications ??= new Applications(this.#rawClient, this.#servers, this.#auth));
  }

  get association(): Association {
    return (this.#association ??= new Association(this.#rawClient, this.#servers, this.#auth));
  }

  get attachedFiles(): AttachedFiles {
    return (this.#attachedFiles ??= new AttachedFiles(this.#rawClient, this.#servers, this.#auth));
  }

  get attachedFilesConfigurations(): AttachedFilesConfigurations {
    return (this.#attachedFilesConfigurations ??= new AttachedFilesConfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get attributes(): Attributes {
    return (this.#attributes ??= new Attributes(this.#rawClient, this.#servers, this.#auth));
  }

  get authentication(): Authentication {
    return (this.#authentication ??= new Authentication(this.#rawClient, this.#servers, this.#auth));
  }

  get calculatedAttributes(): CalculatedAttributes {
    return (this.#calculatedAttributes ??= new CalculatedAttributes(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get campaigns(): Campaigns {
    return (this.#campaigns ??= new Campaigns(this.#rawClient, this.#servers, this.#auth));
  }

  get caseRules(): CaseRules {
    return (this.#caseRules ??= new CaseRules(this.#rawClient, this.#servers, this.#auth));
  }

  get cases(): Cases {
    return (this.#cases ??= new Cases(this.#rawClient, this.#servers, this.#auth));
  }

  get communicationLimitsApi(): CommunicationLimitsApi {
    return (this.#communicationLimitsApi ??= new CommunicationLimitsApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get config(): Config {
    return (this.#config ??= new Config(this.#rawClient, this.#servers, this.#auth));
  }

  get contactEvaluations(): ContactEvaluations {
    return (this.#contactEvaluations ??= new ContactEvaluations(this.#rawClient, this.#servers, this.#auth));
  }

  get contactFlowModules(): ContactFlowModules {
    return (this.#contactFlowModules ??= new ContactFlowModules(this.#rawClient, this.#servers, this.#auth));
  }

  get contactFlows(): ContactFlows {
    return (this.#contactFlows ??= new ContactFlows(this.#rawClient, this.#servers, this.#auth));
  }

  get contacts(): Contacts {
    return (this.#contacts ??= new Contacts(this.#rawClient, this.#servers, this.#auth));
  }

  get content(): Content {
    return (this.#content ??= new Content(this.#rawClient, this.#servers, this.#auth));
  }

  get dataTables(): DataTables {
    return (this.#dataTables ??= new DataTables(this.#rawClient, this.#servers, this.#auth));
  }

  get dataintegrations(): Dataintegrations {
    return (this.#dataintegrations ??= new Dataintegrations(this.#rawClient, this.#servers, this.#auth));
  }

  get domainApi(): DomainApi {
    return (this.#domainApi ??= new DomainApi(this.#rawClient, this.#servers, this.#auth));
  }

  get domainObjectTypes(): DomainObjectTypes {
    return (this.#domainObjectTypes ??= new DomainObjectTypes(this.#rawClient, this.#servers, this.#auth));
  }

  get domains(): Domains {
    return (this.#domains ??= new Domains(this.#rawClient, this.#servers, this.#auth));
  }

  get emailAddresses(): EmailAddresses {
    return (this.#emailAddresses ??= new EmailAddresses(this.#rawClient, this.#servers, this.#auth));
  }

  get evaluationForms(): EvaluationForms {
    return (this.#evaluationForms ??= new EvaluationForms(this.#rawClient, this.#servers, this.#auth));
  }

  get eventStreams(): EventStreams {
    return (this.#eventStreams ??= new EventStreams(this.#rawClient, this.#servers, this.#auth));
  }

  get eventTriggers(): EventTriggers {
    return (this.#eventTriggers ??= new EventTriggers(this.#rawClient, this.#servers, this.#auth));
  }

  get eventintegrations(): Eventintegrations {
    return (this.#eventintegrations ??= new Eventintegrations(this.#rawClient, this.#servers, this.#auth));
  }

  get extractionDefinitions(): ExtractionDefinitions {
    return (this.#extractionDefinitions ??= new ExtractionDefinitions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get fields(): Fields {
    return (this.#fields ??= new Fields(this.#rawClient, this.#servers, this.#auth));
  }

  get flowAssociations(): FlowAssociations {
    return (this.#flowAssociations ??= new FlowAssociations(this.#rawClient, this.#servers, this.#auth));
  }

  get fraudsterApi(): FraudsterApi {
    return (this.#fraudsterApi ??= new FraudsterApi(this.#rawClient, this.#servers, this.#auth));
  }

  get fraudsterRegistrationJobApi(): FraudsterRegistrationJobApi {
    return (this.#fraudsterRegistrationJobApi ??= new FraudsterRegistrationJobApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get hoursOfOperations(): HoursOfOperations {
    return (this.#hoursOfOperations ??= new HoursOfOperations(this.#rawClient, this.#servers, this.#auth));
  }

  get identityResolutionJobs(): IdentityResolutionJobs {
    return (this.#identityResolutionJobs ??= new IdentityResolutionJobs(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get instances(): Instances {
    return (this.#instances ??= new Instances(this.#rawClient, this.#servers, this.#auth));
  }

  get integrationAssociations(): IntegrationAssociations {
    return (this.#integrationAssociations ??= new IntegrationAssociations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get integrations(): Integrations {
    return (this.#integrations ??= new Integrations(this.#rawClient, this.#servers, this.#auth));
  }

  get layouts(): Layouts {
    return (this.#layouts ??= new Layouts(this.#rawClient, this.#servers, this.#auth));
  }

  get media(): Media {
    return (this.#media ??= new Media(this.#rawClient, this.#servers, this.#auth));
  }

  get metadata(): Metadata {
    return (this.#metadata ??= new Metadata(this.#rawClient, this.#servers, this.#auth));
  }

  get metrics(): Metrics {
    return (this.#metrics ??= new Metrics(this.#rawClient, this.#servers, this.#auth));
  }

  get nameApi(): NameApi {
    return (this.#nameApi ??= new NameApi(this.#rawClient, this.#servers, this.#auth));
  }

  get notifications(): Notifications {
    return (this.#notifications ??= new Notifications(this.#rawClient, this.#servers, this.#auth));
  }

  get objectTypes(): ObjectTypes {
    return (this.#objectTypes ??= new ObjectTypes(this.#rawClient, this.#servers, this.#auth));
  }

  get onboarding(): Onboarding {
    return (this.#onboarding ??= new Onboarding(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get overrides(): Overrides {
    return (this.#overrides ??= new Overrides(this.#rawClient, this.#servers, this.#auth));
  }

  get pages(): Pages {
    return (this.#pages ??= new Pages(this.#rawClient, this.#servers, this.#auth));
  }

  get participant(): Participant {
    return (this.#participant ??= new Participant(this.#rawClient, this.#servers, this.#auth));
  }

  get phoneNumber(): PhoneNumber {
    return (this.#phoneNumber ??= new PhoneNumber(this.#rawClient, this.#servers, this.#auth));
  }

  get predefinedAttributes(): PredefinedAttributes {
    return (this.#predefinedAttributes ??= new PredefinedAttributes(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get profiles(): Profiles {
    return (this.#profiles ??= new Profiles(this.#rawClient, this.#servers, this.#auth));
  }

  get prompts(): Prompts {
    return (this.#prompts ??= new Prompts(this.#rawClient, this.#servers, this.#auth));
  }

  get queues(): Queues {
    return (this.#queues ??= new Queues(this.#rawClient, this.#servers, this.#auth));
  }

  get quickConnects(): QuickConnects {
    return (this.#quickConnects ??= new QuickConnects(this.#rawClient, this.#servers, this.#auth));
  }

  get recommenderFilters(): RecommenderFilters {
    return (this.#recommenderFilters ??= new RecommenderFilters(this.#rawClient, this.#servers, this.#auth));
  }

  get recommenderSchemas(): RecommenderSchemas {
    return (this.#recommenderSchemas ??= new RecommenderSchemas(this.#rawClient, this.#servers, this.#auth));
  }

  get recommenders(): Recommenders {
    return (this.#recommenders ??= new Recommenders(this.#rawClient, this.#servers, this.#auth));
  }

  get relatedItems(): RelatedItems {
    return (this.#relatedItems ??= new RelatedItems(this.#rawClient, this.#servers, this.#auth));
  }

  get routingProfiles(): RoutingProfiles {
    return (this.#routingProfiles ??= new RoutingProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get rules(): Rules {
    return (this.#rules ??= new Rules(this.#rawClient, this.#servers, this.#auth));
  }

  get securityProfiles(): SecurityProfiles {
    return (this.#securityProfiles ??= new SecurityProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get segmentDefinitions(): SegmentDefinitions {
    return (this.#segmentDefinitions ??= new SegmentDefinitions(this.#rawClient, this.#servers, this.#auth));
  }

  get segmentStreams(): SegmentStreams {
    return (this.#segmentStreams ??= new SegmentStreams(this.#rawClient, this.#servers, this.#auth));
  }

  get speakerApi(): SpeakerApi {
    return (this.#speakerApi ??= new SpeakerApi(this.#rawClient, this.#servers, this.#auth));
  }

  get speakerEnrollmentJobApi(): SpeakerEnrollmentJobApi {
    return (this.#speakerEnrollmentJobApi ??= new SpeakerEnrollmentJobApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get start(): Start {
    return (this.#start ??= new Start(this.#rawClient, this.#servers, this.#auth));
  }

  get stop(): Stop {
    return (this.#stop ??= new Stop(this.#rawClient, this.#servers, this.#auth));
  }

  get storageConfig(): StorageConfig {
    return (this.#storageConfig ??= new StorageConfig(this.#rawClient, this.#servers, this.#auth));
  }

  get subscriptions(): Subscriptions {
    return (this.#subscriptions ??= new Subscriptions(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get taskApi(): TaskApi {
    return (this.#taskApi ??= new TaskApi(this.#rawClient, this.#servers, this.#auth));
  }

  get templates(): Templates {
    return (this.#templates ??= new Templates(this.#rawClient, this.#servers, this.#auth));
  }

  get testCases(): TestCases {
    return (this.#testCases ??= new TestCases(this.#rawClient, this.#servers, this.#auth));
  }

  get trafficDistributionGroupApi(): TrafficDistributionGroupApi {
    return (this.#trafficDistributionGroupApi ??= new TrafficDistributionGroupApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get uploadJobs(): UploadJobs {
    return (this.#uploadJobs ??= new UploadJobs(this.#rawClient, this.#servers, this.#auth));
  }

  get useCases(): UseCases {
    return (this.#useCases ??= new UseCases(this.#rawClient, this.#servers, this.#auth));
  }

  get userHierarchyGroups(): UserHierarchyGroups {
    return (this.#userHierarchyGroups ??= new UserHierarchyGroups(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get users(): Users {
    return (this.#users ??= new Users(this.#rawClient, this.#servers, this.#auth));
  }

  get values(): Values {
    return (this.#values ??= new Values(this.#rawClient, this.#servers, this.#auth));
  }

  get version(): Version {
    return (this.#version ??= new Version(this.#rawClient, this.#servers, this.#auth));
  }

  get views(): Views {
    return (this.#views ??= new Views(this.#rawClient, this.#servers, this.#auth));
  }

  get watchlistApi(): WatchlistApi {
    return (this.#watchlistApi ??= new WatchlistApi(this.#rawClient, this.#servers, this.#auth));
  }

  get workflows(): Workflows {
    return (this.#workflows ??= new Workflows(this.#rawClient, this.#servers, this.#auth));
  }

  get workspaces(): Workspaces {
    return (this.#workspaces ??= new Workspaces(this.#rawClient, this.#servers, this.#auth));
  }
}
