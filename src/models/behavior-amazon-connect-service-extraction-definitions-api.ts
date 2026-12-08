import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The behavior type. USE_DEFAULT_VALUE returns the specified default value. OMIT excludes the field
 * from the output.
 */
export const BehaviorAmazonConnectServiceExtractionDefinitionsApi = {
  UseDefaultValue: "USE_DEFAULT_VALUE",
  Omit: "OMIT",
} as const;
export type BehaviorAmazonConnectServiceExtractionDefinitionsApi =
  | (typeof BehaviorAmazonConnectServiceExtractionDefinitionsApi)[keyof typeof BehaviorAmazonConnectServiceExtractionDefinitionsApi]
  | (string & {});

export const behaviorAmazonConnectServiceExtractionDefinitionsApiSchema: EnumSchema<BehaviorAmazonConnectServiceExtractionDefinitionsApi> =
  s.enumOf<BehaviorAmazonConnectServiceExtractionDefinitionsApi>(
    BehaviorAmazonConnectServiceExtractionDefinitionsApi,
  );
