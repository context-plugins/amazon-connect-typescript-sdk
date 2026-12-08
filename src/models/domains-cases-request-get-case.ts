import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldIdentifierSchema, type FieldIdentifier } from "./field-identifier.js";

export type DomainsCasesRequestGetCase = {
  /** A list of unique field identifiers. */
  fields: FieldIdentifier[];
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCasesRequestGetCaseSchema: Schema<DomainsCasesRequestGetCase> =
  s.object<DomainsCasesRequestGetCase>(
    {
      fields: s.array(s.lazy(() => fieldIdentifierSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
