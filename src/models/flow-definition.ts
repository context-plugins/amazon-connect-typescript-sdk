import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceFlowConfigSchema, type SourceFlowConfig } from "./source-flow-config.js";
import { taskSchema, type Task } from "./task.js";
import { triggerConfigSchema, type TriggerConfig } from "./trigger-config.js";

export type FlowDefinition = {
  /** A description of the flow you want to create. */
  description?: string;
  /**
   * The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not
   * allowed.
   */
  flowName: string;
  /**
   * The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for
   * encryption.
   */
  kmsArn: string;
  sourceFlowConfig: SourceFlowConfig;
  /**
   * A list of tasks that Customer Profiles performs while transferring the data in the flow run.
   */
  tasks: Task[];
  triggerConfig: TriggerConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowDefinitionSchema: Schema<FlowDefinition> = s.object<FlowDefinition>(
  {
    description: s.optional(s.string()),
    flowName: s.string(),
    kmsArn: s.string(),
    sourceFlowConfig: sourceFlowConfigSchema,
    tasks: s.array(s.lazy(() => taskSchema)),
    triggerConfig: triggerConfigSchema,
    _keysMap: {
      description: "Description",
      flowName: "FlowName",
      kmsArn: "KmsArn",
      sourceFlowConfig: "SourceFlowConfig",
      tasks: "Tasks",
      triggerConfig: "TriggerConfig",
    },
  },
  { additionalProperties: s.json() },
);
