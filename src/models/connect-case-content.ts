import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCaseContent = {
  /** A unique identifier of the case. */
  caseId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCaseContentSchema: Schema<ConnectCaseContent> = s.object<ConnectCaseContent>(
  {
    caseId: s.string(),
  },
  { additionalProperties: s.json() },
);
