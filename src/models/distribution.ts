import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Distribution = {
  /** The Amazon Web Services Region where the traffic is distributed. */
  region: string;
  /** The percentage of the traffic that is distributed, in increments of 10. */
  percentage: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distributionSchema: Schema<Distribution> = s.object<Distribution>(
  {
    region: s.string(),
    percentage: s.int(),
    _keysMap: {
      region: "Region",
      percentage: "Percentage",
    },
  },
  { additionalProperties: s.json() },
);
