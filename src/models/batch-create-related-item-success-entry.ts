import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseIdentifierSchema, type CaseIdentifier } from "./case-identifier.js";

export type BatchCreateRelatedItemSuccessEntry = {
  caseIdentifier: CaseIdentifier;
  /** The unique identifier of the related item. */
  relatedItemId: string;
  /** The Amazon Resource Name (ARN) of the related item. */
  relatedItemArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateRelatedItemSuccessEntrySchema: Schema<BatchCreateRelatedItemSuccessEntry> =
  s.object<BatchCreateRelatedItemSuccessEntry>(
    {
      caseIdentifier: caseIdentifierSchema,
      relatedItemId: s.string(),
      relatedItemArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
