import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the attachment. */
export const StatusRealTimeContactAnalysisAttachment = {
  Approved: "APPROVED",
  Rejected: "REJECTED",
  InProgress: "IN_PROGRESS",
} as const;
export type StatusRealTimeContactAnalysisAttachment =
  | (typeof StatusRealTimeContactAnalysisAttachment)[keyof typeof StatusRealTimeContactAnalysisAttachment]
  | (string & {});

export const statusRealTimeContactAnalysisAttachmentSchema: EnumSchema<StatusRealTimeContactAnalysisAttachment> =
  s.enumOf<StatusRealTimeContactAnalysisAttachment>(StatusRealTimeContactAnalysisAttachment);
