import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChatEntryPointParameters = {
  /** The flow identifier for the test. */
  flowId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatEntryPointParametersSchema: Schema<ChatEntryPointParameters> =
  s.object<ChatEntryPointParameters>(
    {
      flowId: s.optional(s.string()),
      _keysMap: {
        flowId: "FlowId",
      },
    },
    { additionalProperties: s.json() },
  );
