import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemSchema, type Item } from "./item.js";

export type GetTranscriptResponse = {
  /** The initial contact ID for the contact. */
  initialContactId?: string;
  /** The list of messages in the session. */
  transcript?: Item[];
  /**
   * The pagination token. Use the value returned previously in the next subsequent request to
   * retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTranscriptResponseSchema: Schema<GetTranscriptResponse> = s.object<GetTranscriptResponse>(
  {
    initialContactId: s.optional(s.string()),
    transcript: s.optional(s.array(s.lazy(() => itemSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      initialContactId: "InitialContactId",
      transcript: "Transcript",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
