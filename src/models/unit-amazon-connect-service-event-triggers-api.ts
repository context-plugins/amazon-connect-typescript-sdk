import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit of time. */
export const UnitAmazonConnectServiceEventTriggersApi = {
  Minutes: "MINUTES",
  Hours: "HOURS",
  Days: "DAYS",
  Weeks: "WEEKS",
  Months: "MONTHS",
} as const;
export type UnitAmazonConnectServiceEventTriggersApi =
  | (typeof UnitAmazonConnectServiceEventTriggersApi)[keyof typeof UnitAmazonConnectServiceEventTriggersApi]
  | (string & {});

export const unitAmazonConnectServiceEventTriggersApiSchema: EnumSchema<UnitAmazonConnectServiceEventTriggersApi> =
  s.enumOf<UnitAmazonConnectServiceEventTriggersApi>(UnitAmazonConnectServiceEventTriggersApi);
