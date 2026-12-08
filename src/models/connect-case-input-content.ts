import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCaseInputContent = {
  /** A unique identifier of the case. */
  caseId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCaseInputContentSchema: Schema<ConnectCaseInputContent> =
  s.object<ConnectCaseInputContent>(
    {
      caseId: s.string(),
    },
    { additionalProperties: s.json() },
  );
