import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactLensChannelConfiguration = {
  /**
   * The conversational analytics modes enabled for the channel. Valid values: RealTime – Real-time
   * analysis is enabled during the contact. Voice channel only. PostContact – Post-contact analysis
   * is enabled after the contact ends. Voice channel only. ContactLens – Conversational analytics
   * is enabled for the contact. Chat channel only.
   */
  analyticsModes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactLensChannelConfigurationSchema: Schema<ContactLensChannelConfiguration> =
  s.object<ContactLensChannelConfiguration>(
    {
      analyticsModes: s.optional(s.array(s.string())),
      _keysMap: {
        analyticsModes: "AnalyticsModes",
      },
    },
    { additionalProperties: s.json() },
  );
