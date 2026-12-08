import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyticsDataAssociationResult = {
  /** The identifier of the dataset. */
  dataSetId?: string;
  /** The identifier of the target account. */
  targetAccountId?: string;
  /** The Resource Access Manager share ID. */
  resourceShareId?: string;
  /** The Amazon Resource Name (ARN) of the Resource Access Manager share. */
  resourceShareArn?: string;
  /** The Amazon Web Services Resource Access Manager status of association. */
  resourceShareStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsDataAssociationResultSchema: Schema<AnalyticsDataAssociationResult> =
  s.object<AnalyticsDataAssociationResult>(
    {
      dataSetId: s.optional(s.string()),
      targetAccountId: s.optional(s.string()),
      resourceShareId: s.optional(s.string()),
      resourceShareArn: s.optional(s.string()),
      resourceShareStatus: s.optional(s.string()),
      _keysMap: {
        dataSetId: "DataSetId",
        targetAccountId: "TargetAccountId",
        resourceShareId: "ResourceShareId",
        resourceShareArn: "ResourceShareArn",
        resourceShareStatus: "ResourceShareStatus",
      },
    },
    { additionalProperties: s.json() },
  );
