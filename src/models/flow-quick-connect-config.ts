import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlowQuickConnectConfig = {
  /** The contact flow ID for the quick connect configuration. */
  contactFlowId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowQuickConnectConfigSchema: Schema<FlowQuickConnectConfig> = s.object<FlowQuickConnectConfig>(
  {
    contactFlowId: s.string(),
    _keysMap: {
      contactFlowId: "ContactFlowId",
    },
  },
  { additionalProperties: s.json() },
);
