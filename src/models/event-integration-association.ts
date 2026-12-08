import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventIntegrationAssociation = {
  /** The Amazon Resource Name (ARN) for the event integration association. */
  eventIntegrationAssociationArn?: string;
  /** The identifier for the event integration association. */
  eventIntegrationAssociationId?: string;
  /** The name of the event integration. */
  eventIntegrationName?: string;
  /** The identifier for the client that is associated with the event integration. */
  clientId?: string;
  /** The name of the EventBridge rule. */
  eventBridgeRuleName?: string;
  /** The metadata associated with the client. */
  clientAssociationMetadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventIntegrationAssociationSchema: Schema<EventIntegrationAssociation> =
  s.object<EventIntegrationAssociation>(
    {
      eventIntegrationAssociationArn: s.optional(s.string()),
      eventIntegrationAssociationId: s.optional(s.string()),
      eventIntegrationName: s.optional(s.string()),
      clientId: s.optional(s.string()),
      eventBridgeRuleName: s.optional(s.string()),
      clientAssociationMetadata: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        eventIntegrationAssociationArn: "EventIntegrationAssociationArn",
        eventIntegrationAssociationId: "EventIntegrationAssociationId",
        eventIntegrationName: "EventIntegrationName",
        clientId: "ClientId",
        eventBridgeRuleName: "EventBridgeRuleName",
        clientAssociationMetadata: "ClientAssociationMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
