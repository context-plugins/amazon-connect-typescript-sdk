import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CasesContact = {
  /** A unique identifier of a contact in Connect Customer. */
  contactArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesContactSchema: Schema<CasesContact> = s.object<CasesContact>(
  {
    contactArn: s.string(),
  },
  { additionalProperties: s.json() },
);
