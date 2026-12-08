import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  behaviorAmazonConnectServiceExtractionDefinitionsApiSchema,
  type BehaviorAmazonConnectServiceExtractionDefinitionsApi,
} from "./behavior-amazon-connect-service-extraction-definitions-api.js";

export type ExtractionDefinitionNotFoundBehavior = {
  /**
   * The behavior type. USE_DEFAULT_VALUE returns the specified default value. OMIT excludes the
   * field from the output.
   */
  behavior: BehaviorAmazonConnectServiceExtractionDefinitionsApi;
  /** The default value to use when the behavior is USE_DEFAULT_VALUE. */
  defaultValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionDefinitionNotFoundBehaviorSchema: Schema<ExtractionDefinitionNotFoundBehavior> =
  s.object<ExtractionDefinitionNotFoundBehavior>(
    {
      behavior: behaviorAmazonConnectServiceExtractionDefinitionsApiSchema,
      defaultValue: s.optional(s.string()),
      _keysMap: {
        behavior: "Behavior",
        defaultValue: "DefaultValue",
      },
    },
    { additionalProperties: s.json() },
  );
