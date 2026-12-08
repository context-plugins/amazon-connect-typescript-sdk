import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactLensSummaryConfiguration = {
  /**
   * The conversational analytics summary modes enabled for the contact. Valid values: PostContact |
   * AutomatedInteraction | ContactChain.
   */
  summaryModes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactLensSummaryConfigurationSchema: Schema<ContactLensSummaryConfiguration> =
  s.object<ContactLensSummaryConfiguration>(
    {
      summaryModes: s.optional(s.array(s.string())),
      _keysMap: {
        summaryModes: "SummaryModes",
      },
    },
    { additionalProperties: s.json() },
  );
