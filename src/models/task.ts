import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorOperatorSchema, type ConnectorOperator } from "./connector-operator.js";
import { taskTypeSchema, type TaskType } from "./task-type.js";

export type Task = {
  connectorOperator?: ConnectorOperator;
  /**
   * A field in a destination connector, or a field value against which Amazon AppFlow validates a
   * source field.
   */
  destinationField?: string;
  /** The source fields to which a particular task is applied. */
  sourceFields: string[];
  /**
   * A map used to store task-related information. The service looks for particular information
   * based on the TaskType.
   */
  taskProperties?: Record<string, string>;
  /** Specifies the particular task implementation that Amazon AppFlow performs. */
  taskType: TaskType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskSchema: Schema<Task> = s.object<Task>(
  {
    connectorOperator: s.optional(s.lazy(() => connectorOperatorSchema)),
    destinationField: s.optional(s.string()),
    sourceFields: s.array(s.string()),
    taskProperties: s.optional(s.record(s.string(), s.string())),
    taskType: taskTypeSchema,
    _keysMap: {
      connectorOperator: "ConnectorOperator",
      destinationField: "DestinationField",
      sourceFields: "SourceFields",
      taskProperties: "TaskProperties",
      taskType: "TaskType",
    },
  },
  { additionalProperties: s.json() },
);
