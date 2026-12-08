import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transcriptSchema, type Transcript } from "./transcript.js";

export type ContactAnalysis = {
  transcript?: Transcript;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAnalysisSchema: Schema<ContactAnalysis> = s.object<ContactAnalysis>(
  {
    transcript: s.optional(s.lazy(() => transcriptSchema)),
    _keysMap: {
      transcript: "Transcript",
    },
  },
  { additionalProperties: s.json() },
);
