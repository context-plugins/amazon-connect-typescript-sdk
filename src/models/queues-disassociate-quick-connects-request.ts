import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueuesDisassociateQuickConnectsRequest = {
  /** The quick connects to disassociate from the queue. */
  quickConnectIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesDisassociateQuickConnectsRequestSchema: Schema<QueuesDisassociateQuickConnectsRequest> =
  s.object<QueuesDisassociateQuickConnectsRequest>(
    {
      quickConnectIds: s.array(s.string()),
      _keysMap: {
        quickConnectIds: "QuickConnectIds",
      },
    },
    { additionalProperties: s.json() },
  );
