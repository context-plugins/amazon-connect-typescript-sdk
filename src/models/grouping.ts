import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Grouping = {
  Queue: "QUEUE",
  Channel: "CHANNEL",
  RoutingProfile: "ROUTING_PROFILE",
  RoutingStepExpression: "ROUTING_STEP_EXPRESSION",
  AgentStatus: "AGENT_STATUS",
  Subtype: "SUBTYPE",
  ValidationTestType: "VALIDATION_TEST_TYPE",
} as const;
export type Grouping = (typeof Grouping)[keyof typeof Grouping] | (string & {});

export const groupingSchema: EnumSchema<Grouping> = s.enumOf<Grouping>(Grouping);
