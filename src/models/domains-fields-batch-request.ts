import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldIdentifierSchema, type FieldIdentifier } from "./field-identifier.js";

export type DomainsFieldsBatchRequest = {
  /** A list of unique field identifiers. */
  fields: FieldIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsFieldsBatchRequestSchema: Schema<DomainsFieldsBatchRequest> =
  s.object<DomainsFieldsBatchRequest>(
    {
      fields: s.array(s.lazy(() => fieldIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
