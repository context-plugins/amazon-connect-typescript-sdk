import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskTemplateContactHooks = {
  /**
   * The identifier of the flow module that runs when an agent attempts to disconnect from a task
   * created by referencing this template. If no agent ever connects to the task, the flow module
   * runs when the task is terminated.
   */
  wrapUpFlowId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskTemplateContactHooksSchema: Schema<TaskTemplateContactHooks> =
  s.object<TaskTemplateContactHooks>(
    {
      wrapUpFlowId: s.optional(s.string()),
      _keysMap: {
        wrapUpFlowId: "WrapUpFlowId",
      },
    },
    { additionalProperties: s.json() },
  );
