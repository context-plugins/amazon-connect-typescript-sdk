import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusEnabledSchema, type StatusEnabled } from "./status-enabled.js";

export type QueuesStatusRequest = {
  /** The status of the queue. */
  status: StatusEnabled;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesStatusRequestSchema: Schema<QueuesStatusRequest> = s.object<QueuesStatusRequest>(
  {
    status: statusEnabledSchema,
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
