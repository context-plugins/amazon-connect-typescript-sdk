import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressInfoSchema, type EmailAddressInfo } from "./email-address-info.js";
import {
  outboundAdditionalRecipientsSchema,
  type OutboundAdditionalRecipients,
} from "./outbound-additional-recipients.js";
import { outboundEmailContentSchema, type OutboundEmailContent } from "./outbound-email-content.js";
import { sourceCampaignSchema, type SourceCampaign } from "./source-campaign.js";
import {
  trafficTypeAmazonConnectServiceOperationsApiSchema,
  type TrafficTypeAmazonConnectServiceOperationsApi,
} from "./traffic-type-amazon-connect-service-operations-api.js";

export type InstanceOutboundEmailRequest = {
  fromEmailAddress: EmailAddressInfo;
  destinationEmailAddress: EmailAddressInfo;
  additionalRecipients?: OutboundAdditionalRecipients;
  emailMessage: OutboundEmailContent;
  /** Denotes the class of traffic. Only the CAMPAIGN traffic type is supported. */
  trafficType: TrafficTypeAmazonConnectServiceOperationsApi;
  sourceCampaign?: SourceCampaign;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceOutboundEmailRequestSchema: Schema<InstanceOutboundEmailRequest> =
  s.object<InstanceOutboundEmailRequest>(
    {
      fromEmailAddress: emailAddressInfoSchema,
      destinationEmailAddress: emailAddressInfoSchema,
      additionalRecipients: s.optional(s.lazy(() => outboundAdditionalRecipientsSchema)),
      emailMessage: outboundEmailContentSchema,
      trafficType: trafficTypeAmazonConnectServiceOperationsApiSchema,
      sourceCampaign: s.optional(s.lazy(() => sourceCampaignSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        fromEmailAddress: "FromEmailAddress",
        destinationEmailAddress: "DestinationEmailAddress",
        additionalRecipients: "AdditionalRecipients",
        emailMessage: "EmailMessage",
        trafficType: "TrafficType",
        sourceCampaign: "SourceCampaign",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
