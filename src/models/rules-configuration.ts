import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  behaviorRulesConfigurationSchema,
  type BehaviorRulesConfiguration,
} from "./behavior-rules-configuration.js";

export type RulesConfiguration = {
  /**
   * Controls whether Contact Lens rules are evaluated for the contact. Valid values: Enable |
   * Disable.
   */
  behavior?: BehaviorRulesConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesConfigurationSchema: Schema<RulesConfiguration> = s.object<RulesConfiguration>(
  {
    behavior: s.optional(s.lazy(() => behaviorRulesConfigurationSchema)),
    _keysMap: {
      behavior: "Behavior",
    },
  },
  { additionalProperties: s.json() },
);
