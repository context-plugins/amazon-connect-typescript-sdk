import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateStreamForSegmentsResponse = {
  /** A confirmation message indicating the stream was disassociated successfully. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateStreamForSegmentsResponseSchema: Schema<DisassociateStreamForSegmentsResponse> =
  s.object<DisassociateStreamForSegmentsResponse>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
