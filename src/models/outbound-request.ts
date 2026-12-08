import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelSubtypeParametersSchema,
  type ChannelSubtypeParameters,
} from "./channel-subtype-parameters.js";

export type OutboundRequest = {
  clientToken: string;
  expirationTime: Date;
  /** Exactly one member is set. */
  channelSubtypeParameters: ChannelSubtypeParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundRequestSchema: Schema<OutboundRequest> = s.object<OutboundRequest>(
  {
    clientToken: s.string(),
    expirationTime: s.dateTime(),
    channelSubtypeParameters: channelSubtypeParametersSchema,
  },
  { additionalProperties: s.json() },
);
