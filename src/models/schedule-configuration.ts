import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unitAmazonConnectServiceSubscriptionsApiSchema,
  type UnitAmazonConnectServiceSubscriptionsApi,
} from "./unit-amazon-connect-service-subscriptions-api.js";

export type ScheduleConfiguration = {
  /** The interval between scheduled executions. */
  interval: number;
  /**
   * The unit for the interval. The following are valid values: HOURLY: The interval is measured in
   * hours.
   */
  unit?: UnitAmazonConnectServiceSubscriptionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleConfigurationSchema: Schema<ScheduleConfiguration> = s.object<ScheduleConfiguration>(
  {
    interval: s.int(),
    unit: s.optional(s.lazy(() => unitAmazonConnectServiceSubscriptionsApiSchema)),
    _keysMap: {
      interval: "Interval",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
