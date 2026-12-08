import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scopeAmazonConnectServiceIntegrationsApiSchema,
  type ScopeAmazonConnectServiceIntegrationsApi,
} from "./scope-amazon-connect-service-integrations-api.js";

export type GetIntegrationResponse = {
  /** The unique name of the domain. */
  domainName: string;
  /** The URI of the S3 bucket or any other type of data source. */
  uri: string;
  /** The name of the profile object type. */
  objectTypeName?: string;
  /** The timestamp of when the domain was created. */
  createdAt: Date;
  /** The timestamp of when the domain was most recently edited. */
  lastUpdatedAt: Date;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /**
   * A map in which each key is an event type from an external application such as Segment or
   * Shopify, and each value is an ObjectTypeName (template) used to ingest the event. It supports
   * the following event types: SegmentIdentify, ShopifyCreateCustomers, ShopifyUpdateCustomers,
   * ShopifyCreateDraftOrders, ShopifyUpdateDraftOrders, ShopifyCreateOrders, and
   * ShopifyUpdatedOrders.
   */
  objectTypeNames?: Record<string, string>;
  /** Unique identifier for the workflow. */
  workflowId?: string;
  /**
   * Boolean that shows if the Flow that's associated with the Integration is created in Amazon
   * Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.
   */
  isUnstructured?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the IAM role. The Integration uses this role to make Customer
   * Profiles requests on your behalf.
   */
  roleArn?: string;
  /**
   * A list of unique names for active event triggers associated with the integration. This list
   * would be empty if no Event Trigger is associated with the integration.
   */
  eventTriggerNames?: string[];
  /**
   * Specifies whether the integration applies to profile level data (associated with profiles) or
   * domain level data (not associated with any specific profile). The default value is PROFILE.
   */
  scope?: ScopeAmazonConnectServiceIntegrationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIntegrationResponseSchema: Schema<GetIntegrationResponse> = s.object<GetIntegrationResponse>(
  {
    domainName: s.string(),
    uri: s.string(),
    objectTypeName: s.optional(s.string()),
    createdAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
    tags: s.optional(s.record(s.string(), s.string())),
    objectTypeNames: s.optional(s.record(s.string(), s.string())),
    workflowId: s.optional(s.string()),
    isUnstructured: s.optional(s.boolean()),
    roleArn: s.optional(s.string()),
    eventTriggerNames: s.optional(s.array(s.string())),
    scope: s.optional(s.lazy(() => scopeAmazonConnectServiceIntegrationsApiSchema)),
    _keysMap: {
      domainName: "DomainName",
      uri: "Uri",
      objectTypeName: "ObjectTypeName",
      createdAt: "CreatedAt",
      lastUpdatedAt: "LastUpdatedAt",
      tags: "Tags",
      objectTypeNames: "ObjectTypeNames",
      workflowId: "WorkflowId",
      isUnstructured: "IsUnstructured",
      roleArn: "RoleArn",
      eventTriggerNames: "EventTriggerNames",
      scope: "Scope",
    },
  },
  { additionalProperties: s.json() },
);
