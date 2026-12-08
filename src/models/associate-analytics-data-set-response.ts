import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateAnalyticsDataSetResponse = {
  /** The identifier of the dataset that was associated. */
  dataSetId?: string;
  /** The identifier of the target account. */
  targetAccountId?: string;
  /** The Resource Access Manager share ID that is generated. */
  resourceShareId?: string;
  /** The Amazon Resource Name (ARN) of the Resource Access Manager share. */
  resourceShareArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAnalyticsDataSetResponseSchema: Schema<AssociateAnalyticsDataSetResponse> =
  s.object<AssociateAnalyticsDataSetResponse>(
    {
      dataSetId: s.optional(s.string()),
      targetAccountId: s.optional(s.string()),
      resourceShareId: s.optional(s.string()),
      resourceShareArn: s.optional(s.string()),
      _keysMap: {
        dataSetId: "DataSetId",
        targetAccountId: "TargetAccountId",
        resourceShareId: "ResourceShareId",
        resourceShareArn: "ResourceShareArn",
      },
    },
    { additionalProperties: s.json() },
  );
