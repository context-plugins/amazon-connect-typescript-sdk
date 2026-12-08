import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailMessageReference = {
  /** The name of the email message reference */
  name?: string;
  /** The Amazon Resource Name (ARN) of the email message reference */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailMessageReferenceSchema: Schema<EmailMessageReference> = s.object<EmailMessageReference>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
