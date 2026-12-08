import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analyticsDataAssociationResultSchema,
  type AnalyticsDataAssociationResult,
} from "./analytics-data-association-result.js";
import { errorResultSchema, type ErrorResult } from "./error-result.js";

export type BatchAssociateAnalyticsDataSetResponse = {
  /**
   * Information about associations that are successfully created: DataSetId, TargetAccountId,
   * ResourceShareId, ResourceShareArn.
   */
  created?: AnalyticsDataAssociationResult[];
  /** A list of errors for datasets that aren't successfully associated with the target account. */
  errors?: ErrorResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateAnalyticsDataSetResponseSchema: Schema<BatchAssociateAnalyticsDataSetResponse> =
  s.object<BatchAssociateAnalyticsDataSetResponse>(
    {
      created: s.optional(s.array(s.lazy(() => analyticsDataAssociationResultSchema))),
      errors: s.optional(s.array(s.lazy(() => errorResultSchema))),
      _keysMap: {
        created: "Created",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
