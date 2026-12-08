import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unitAmazonConnectServiceEventTriggersApiSchema,
  type UnitAmazonConnectServiceEventTriggersApi,
} from "./unit-amazon-connect-service-event-triggers-api.js";

export type Period = {
  /** The unit of time. */
  unit: UnitAmazonConnectServiceEventTriggersApi;
  /** The amount of time of the specified unit. */
  value: number;
  /** The maximum allowed number of destination invocations per profile. */
  maxInvocationsPerProfile?: number;
  /**
   * If set to true, there is no limit on the number of destination invocations per profile. The
   * default is false.
   */
  unlimited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const periodSchema: Schema<Period> = s.object<Period>(
  {
    unit: unitAmazonConnectServiceEventTriggersApiSchema,
    value: s.int(),
    maxInvocationsPerProfile: s.optional(s.int()),
    unlimited: s.optional(s.boolean()),
    _keysMap: {
      unit: "Unit",
      value: "Value",
      maxInvocationsPerProfile: "MaxInvocationsPerProfile",
      unlimited: "Unlimited",
    },
  },
  { additionalProperties: s.json() },
);
