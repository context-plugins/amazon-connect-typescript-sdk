import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTriggerDimensionSchema, type EventTriggerDimension } from "./event-trigger-dimension.js";
import { logicalOperatorSchema, type LogicalOperator } from "./logical-operator.js";

export type EventTriggerCondition = {
  /** A list of dimensions to be evaluated for the event. */
  eventTriggerDimensions: EventTriggerDimension[];
  /** The operator used to combine multiple dimensions. */
  logicalOperator: LogicalOperator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTriggerConditionSchema: Schema<EventTriggerCondition> = s.object<EventTriggerCondition>(
  {
    eventTriggerDimensions: s.array(s.lazy(() => eventTriggerDimensionSchema)),
    logicalOperator: logicalOperatorSchema,
    _keysMap: {
      eventTriggerDimensions: "EventTriggerDimensions",
      logicalOperator: "LogicalOperator",
    },
  },
  { additionalProperties: s.json() },
);
