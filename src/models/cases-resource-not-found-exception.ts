import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CasesResourceNotFoundException = {
  message: string;
  /** Unique identifier of the resource affected. */
  resourceId: string;
  /** Type of the resource affected. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesResourceNotFoundExceptionSchema: Schema<CasesResourceNotFoundException> =
  s.object<CasesResourceNotFoundException>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
