import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorResultSchema, type ErrorResult } from "./error-result.js";

export type BatchDisassociateAnalyticsDataSetResponse = {
  /** An array of successfully disassociated dataset identifiers. */
  deleted?: string[];
  /** A list of errors for any datasets not successfully removed. */
  errors?: ErrorResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateAnalyticsDataSetResponseSchema: Schema<BatchDisassociateAnalyticsDataSetResponse> =
  s.object<BatchDisassociateAnalyticsDataSetResponse>(
    {
      deleted: s.optional(s.array(s.string())),
      errors: s.optional(s.array(s.lazy(() => errorResultSchema))),
      _keysMap: {
        deleted: "Deleted",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
