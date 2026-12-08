import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of flow module. */
export const StateAmazonConnectServiceMetadataApi = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type StateAmazonConnectServiceMetadataApi =
  | (typeof StateAmazonConnectServiceMetadataApi)[keyof typeof StateAmazonConnectServiceMetadataApi]
  | (string & {});

export const stateAmazonConnectServiceMetadataApiSchema: EnumSchema<StateAmazonConnectServiceMetadataApi> =
  s.enumOf<StateAmazonConnectServiceMetadataApi>(StateAmazonConnectServiceMetadataApi);
