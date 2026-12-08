import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the contact evaluation. */
export const StatusDraft = {
  Draft: "DRAFT",
  Submitted: "SUBMITTED",
  ReviewRequested: "REVIEW_REQUESTED",
  UnderReview: "UNDER_REVIEW",
} as const;
export type StatusDraft = (typeof StatusDraft)[keyof typeof StatusDraft] | (string & {});

export const statusDraftSchema: EnumSchema<StatusDraft> = s.enumOf<StatusDraft>(StatusDraft);
