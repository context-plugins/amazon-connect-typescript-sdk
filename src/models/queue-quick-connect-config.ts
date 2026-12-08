import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueueQuickConnectConfig = {
  /** The identifier for the queue. */
  queueId: string;
  /** The identifier of the flow. */
  contactFlowId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueQuickConnectConfigSchema: Schema<QueueQuickConnectConfig> =
  s.object<QueueQuickConnectConfig>(
    {
      queueId: s.string(),
      contactFlowId: s.string(),
      _keysMap: {
        queueId: "QueueId",
        contactFlowId: "ContactFlowId",
      },
    },
    { additionalProperties: s.json() },
  );
