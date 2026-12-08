import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyticsDataInstanceAssociationsRequest = {
  /** An array of dataset identifiers to associate. */
  dataSetIds: string[];
  /**
   * The identifier of the target account. Use to associate a dataset to a different account than
   * the one containing the Connect Customer instance. If not specified, by default this value is
   * the Amazon Web Services account that has the Connect Customer instance.
   */
  targetAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsDataInstanceAssociationsRequestSchema: Schema<AnalyticsDataInstanceAssociationsRequest> =
  s.object<AnalyticsDataInstanceAssociationsRequest>(
    {
      dataSetIds: s.array(s.string()),
      targetAccountId: s.optional(s.string()),
      _keysMap: {
        dataSetIds: "DataSetIds",
        targetAccountId: "TargetAccountId",
      },
    },
    { additionalProperties: s.json() },
  );
