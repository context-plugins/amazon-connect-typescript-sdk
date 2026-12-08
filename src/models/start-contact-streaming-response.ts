import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartContactStreamingResponse = {
  /** The identifier of the streaming configuration enabled. */
  streamingId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startContactStreamingResponseSchema: Schema<StartContactStreamingResponse> =
  s.object<StartContactStreamingResponse>(
    {
      streamingId: s.string(),
      _keysMap: {
        streamingId: "StreamingId",
      },
    },
    { additionalProperties: s.json() },
  );
