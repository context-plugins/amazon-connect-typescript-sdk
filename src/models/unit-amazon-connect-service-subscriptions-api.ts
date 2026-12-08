import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit for the interval. The following are valid values: HOURLY: The interval is measured in
 * hours.
 */
export const UnitAmazonConnectServiceSubscriptionsApi = {
  Hourly: "HOURLY",
} as const;
export type UnitAmazonConnectServiceSubscriptionsApi =
  | (typeof UnitAmazonConnectServiceSubscriptionsApi)[keyof typeof UnitAmazonConnectServiceSubscriptionsApi]
  | (string & {});

export const unitAmazonConnectServiceSubscriptionsApiSchema: EnumSchema<UnitAmazonConnectServiceSubscriptionsApi> =
  s.enumOf<UnitAmazonConnectServiceSubscriptionsApi>(UnitAmazonConnectServiceSubscriptionsApi);
