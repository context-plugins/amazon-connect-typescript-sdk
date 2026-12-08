import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignSchema, type Campaign } from "./campaign.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";
import { outboundStrategySchema, type OutboundStrategy } from "./outbound-strategy.js";

export type ContactDataRequest = {
  systemEndpoint?: Endpoint;
  customerEndpoint?: Endpoint;
  /** Identifier to uniquely identify individual requests in the batch. */
  requestIdentifier?: string;
  /**
   * The identifier of the queue associated with the Connect Customer instance in which contacts
   * that are created will be queued.
   */
  queueId?: string;
  /** List of attributes to be stored in a contact. */
  attributes?: Record<string, string>;
  campaign?: Campaign;
  outboundStrategy?: OutboundStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDataRequestSchema: Schema<ContactDataRequest> = s.object<ContactDataRequest>(
  {
    systemEndpoint: s.optional(s.lazy(() => endpointSchema)),
    customerEndpoint: s.optional(s.lazy(() => endpointSchema)),
    requestIdentifier: s.optional(s.string()),
    queueId: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    campaign: s.optional(s.lazy(() => campaignSchema)),
    outboundStrategy: s.optional(s.lazy(() => outboundStrategySchema)),
    _keysMap: {
      systemEndpoint: "SystemEndpoint",
      customerEndpoint: "CustomerEndpoint",
      requestIdentifier: "RequestIdentifier",
      queueId: "QueueId",
      attributes: "Attributes",
      campaign: "Campaign",
      outboundStrategy: "OutboundStrategy",
    },
  },
  { additionalProperties: s.json() },
);
