import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dialerConfigSchema, type DialerConfig } from "./dialer-config.js";

export type CampaignsDialerConfigRequest = {
  /** Exactly one member is set. */
  dialerConfig: DialerConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignsDialerConfigRequestSchema: Schema<CampaignsDialerConfigRequest> =
  s.object<CampaignsDialerConfigRequest>(
    {
      dialerConfig: dialerConfigSchema,
    },
    { additionalProperties: s.json() },
  );
