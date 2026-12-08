import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSet = {
  /** The identifier of the dataset to remove. */
  dataSetId: string;
  /**
   * The identifier of the target account. Use to associate a dataset to a different account than
   * the one containing the Connect Customer instance. If not specified, by default this value is
   * the Amazon Web Services account that has the Connect Customer instance.
   */
  targetAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSetSchema: Schema<AnalyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSet> =
  s.object<AnalyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSet>(
    {
      dataSetId: s.string(),
      targetAccountId: s.optional(s.string()),
      _keysMap: {
        dataSetId: "DataSetId",
        targetAccountId: "TargetAccountId",
      },
    },
    { additionalProperties: s.json() },
  );
