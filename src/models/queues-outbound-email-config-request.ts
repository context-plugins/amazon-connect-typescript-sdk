import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outboundEmailConfigSchema, type OutboundEmailConfig } from "./outbound-email-config.js";

export type QueuesOutboundEmailConfigRequest = {
  outboundEmailConfig: OutboundEmailConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesOutboundEmailConfigRequestSchema: Schema<QueuesOutboundEmailConfigRequest> =
  s.object<QueuesOutboundEmailConfigRequest>(
    {
      outboundEmailConfig: outboundEmailConfigSchema,
      _keysMap: {
        outboundEmailConfig: "OutboundEmailConfig",
      },
    },
    { additionalProperties: s.json() },
  );
