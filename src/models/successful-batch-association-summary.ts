import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuccessfulBatchAssociationSummary = {
  /** The Amazon Resource Name (ARN) of the resource that was successfully associated. */
  resourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulBatchAssociationSummarySchema: Schema<SuccessfulBatchAssociationSummary> =
  s.object<SuccessfulBatchAssociationSummary>(
    {
      resourceArn: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
