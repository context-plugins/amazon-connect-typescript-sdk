import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The aggregation operation to perform for the calculated attribute. */
export const Statistic = {
  FirstOccurrence: "FIRST_OCCURRENCE",
  LastOccurrence: "LAST_OCCURRENCE",
  Count: "COUNT",
  Sum: "SUM",
  Minimum: "MINIMUM",
  Maximum: "MAXIMUM",
  Average: "AVERAGE",
  MaxOccurrence: "MAX_OCCURRENCE",
  RecentOccurrences: "RECENT_OCCURRENCES",
} as const;
export type Statistic = (typeof Statistic)[keyof typeof Statistic] | (string & {});

export const statisticSchema: EnumSchema<Statistic> = s.enumOf<Statistic>(Statistic);
