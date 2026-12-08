import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutboundCallerConfig = {
  /** The caller ID name. */
  outboundCallerIdName?: string;
  /** The caller ID number. */
  outboundCallerIdNumberId?: string;
  /** The outbound whisper flow to be used during an outbound call. */
  outboundFlowId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundCallerConfigSchema: Schema<OutboundCallerConfig> = s.object<OutboundCallerConfig>(
  {
    outboundCallerIdName: s.optional(s.string()),
    outboundCallerIdNumberId: s.optional(s.string()),
    outboundFlowId: s.optional(s.string()),
    _keysMap: {
      outboundCallerIdName: "OutboundCallerIdName",
      outboundCallerIdNumberId: "OutboundCallerIdNumberId",
      outboundFlowId: "OutboundFlowId",
    },
  },
  { additionalProperties: s.json() },
);
