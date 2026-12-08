import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";

export type DomainsSegmentDefinitionsSubscriptionsRequest = {
  scheduleConfiguration?: ScheduleConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsSegmentDefinitionsSubscriptionsRequestSchema: Schema<DomainsSegmentDefinitionsSubscriptionsRequest> =
  s.object<DomainsSegmentDefinitionsSubscriptionsRequest>(
    {
      scheduleConfiguration: s.optional(s.lazy(() => scheduleConfigurationSchema)),
      _keysMap: {
        scheduleConfiguration: "ScheduleConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
