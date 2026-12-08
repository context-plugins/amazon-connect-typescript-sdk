import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrafficDistributionGroupUserSummary = {
  /** The identifier for the user. This can be the ID or the ARN of the user. */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficDistributionGroupUserSummarySchema: Schema<TrafficDistributionGroupUserSummary> =
  s.object<TrafficDistributionGroupUserSummary>(
    {
      userId: s.optional(s.string()),
      _keysMap: {
        userId: "UserId",
      },
    },
    { additionalProperties: s.json() },
  );
