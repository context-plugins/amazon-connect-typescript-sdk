import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outboundCallerConfigSchema, type OutboundCallerConfig } from "./outbound-caller-config.js";

export type QueuesOutboundCallerConfigRequest = {
  outboundCallerConfig: OutboundCallerConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesOutboundCallerConfigRequestSchema: Schema<QueuesOutboundCallerConfigRequest> =
  s.object<QueuesOutboundCallerConfigRequest>(
    {
      outboundCallerConfig: outboundCallerConfigSchema,
      _keysMap: {
        outboundCallerConfig: "OutboundCallerConfig",
      },
    },
    { additionalProperties: s.json() },
  );
