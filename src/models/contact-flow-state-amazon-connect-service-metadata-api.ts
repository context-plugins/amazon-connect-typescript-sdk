import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of flow. */
export const ContactFlowStateAmazonConnectServiceMetadataApi = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type ContactFlowStateAmazonConnectServiceMetadataApi =
  | (typeof ContactFlowStateAmazonConnectServiceMetadataApi)[keyof typeof ContactFlowStateAmazonConnectServiceMetadataApi]
  | (string & {});

export const contactFlowStateAmazonConnectServiceMetadataApiSchema: EnumSchema<ContactFlowStateAmazonConnectServiceMetadataApi> =
  s.enumOf<ContactFlowStateAmazonConnectServiceMetadataApi>(ContactFlowStateAmazonConnectServiceMetadataApi);
