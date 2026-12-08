import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueuesAssociateQuickConnectsRequest = {
  /** The quick connects to associate with this queue. */
  quickConnectIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesAssociateQuickConnectsRequestSchema: Schema<QueuesAssociateQuickConnectsRequest> =
  s.object<QueuesAssociateQuickConnectsRequest>(
    {
      quickConnectIds: s.array(s.string()),
      _keysMap: {
        quickConnectIds: "QuickConnectIds",
      },
    },
    { additionalProperties: s.json() },
  );
