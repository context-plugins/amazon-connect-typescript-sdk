import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsModeSchema, type AnalyticsMode } from "./analytics-mode.js";
import {
  statusContactAnalysisReferenceSchema,
  type StatusContactAnalysisReference,
} from "./status-contact-analysis-reference.js";

export type ContactAnalysisReference = {
  /** Identifier of the contact analysis reference. */
  name?: string;
  /** The location path of the contact analysis reference. */
  value?: string;
  /** Status of the contact analysis reference type. */
  status?: StatusContactAnalysisReference;
  /** The Amazon Resource Name (ARN) of the contact analysis reference. */
  arn?: string;
  /** The analytics mode of the contact analysis. */
  analyticsMode?: AnalyticsMode;
  /** Indicates whether sensitive data has been redacted from the contact analysis. */
  isRedacted?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAnalysisReferenceSchema: Schema<ContactAnalysisReference> =
  s.object<ContactAnalysisReference>(
    {
      name: s.optional(s.string()),
      value: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusContactAnalysisReferenceSchema)),
      arn: s.optional(s.string()),
      analyticsMode: s.optional(s.lazy(() => analyticsModeSchema)),
      isRedacted: s.optional(s.boolean()),
      _keysMap: {
        name: "Name",
        value: "Value",
        status: "Status",
        arn: "Arn",
        analyticsMode: "AnalyticsMode",
        isRedacted: "IsRedacted",
      },
    },
    { additionalProperties: s.json() },
  );
