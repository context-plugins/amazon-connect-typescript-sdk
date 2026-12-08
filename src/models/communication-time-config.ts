import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localTimeZoneConfigSchema, type LocalTimeZoneConfig } from "./local-time-zone-config.js";
import { timeWindowSchema, type TimeWindow } from "./time-window.js";

export type CommunicationTimeConfig = {
  localTimeZoneConfig: LocalTimeZoneConfig;
  telephony?: TimeWindow;
  sms?: TimeWindow;
  email?: TimeWindow;
  whatsApp?: TimeWindow;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const communicationTimeConfigSchema: Schema<CommunicationTimeConfig> =
  s.object<CommunicationTimeConfig>(
    {
      localTimeZoneConfig: localTimeZoneConfigSchema,
      telephony: s.optional(s.lazy(() => timeWindowSchema)),
      sms: s.optional(s.lazy(() => timeWindowSchema)),
      email: s.optional(s.lazy(() => timeWindowSchema)),
      whatsApp: s.optional(s.lazy(() => timeWindowSchema)),
    },
    { additionalProperties: s.json() },
  );
