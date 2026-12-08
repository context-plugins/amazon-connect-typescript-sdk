import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseEventIncludedDataSchema, type CaseEventIncludedData } from "./case-event-included-data.js";
import {
  relatedItemEventIncludedDataSchema,
  type RelatedItemEventIncludedData,
} from "./related-item-event-included-data.js";

export type EventIncludedData = {
  caseData?: CaseEventIncludedData;
  relatedItemData?: RelatedItemEventIncludedData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventIncludedDataSchema: Schema<EventIncludedData> = s.object<EventIncludedData>(
  {
    caseData: s.optional(s.lazy(() => caseEventIncludedDataSchema)),
    relatedItemData: s.optional(s.lazy(() => relatedItemEventIncludedDataSchema)),
  },
  { additionalProperties: s.json() },
);
