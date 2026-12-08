import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSchema, type Contact } from "./contact.js";

export type DescribeContactResponse = {
  contact?: Contact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContactResponseSchema: Schema<DescribeContactResponse> =
  s.object<DescribeContactResponse>(
    {
      contact: s.optional(s.lazy(() => contactSchema)),
      _keysMap: {
        contact: "Contact",
      },
    },
    { additionalProperties: s.json() },
  );
