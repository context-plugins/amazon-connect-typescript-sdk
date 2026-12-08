import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactAnalysisReferenceState = {
  /**
   * The status of conversational analytics processing for the contact. Valid values: REQUESTED –
   * Analysis has been requested for the contact and has not finished. COMPLETED – Analysis finished
   * successfully. FAILED – Analysis did not finish successfully. See StatusReason for the cause.
   */
  status?: string;
  /**
   * The reason for the current analysis status. This value is populated only when the status is
   * FAILED.
   */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAnalysisReferenceStateSchema: Schema<ContactAnalysisReferenceState> =
  s.object<ContactAnalysisReferenceState>(
    {
      status: s.optional(s.string()),
      statusReason: s.optional(s.string()),
      _keysMap: {
        status: "Status",
        statusReason: "StatusReason",
      },
    },
    { additionalProperties: s.json() },
  );
