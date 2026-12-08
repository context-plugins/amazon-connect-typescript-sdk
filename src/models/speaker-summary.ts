import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SpeakerSummary = {
  /** The identifier of the domain that contains the speaker. */
  domainId?: string;
  /** The client-provided identifier for the speaker. */
  customerSpeakerId?: string;
  /** The service-generated identifier for the speaker. */
  generatedSpeakerId?: string;
  /** The current status of the speaker. */
  status?: string;
  /** A timestamp showing the speaker's creation time. */
  createdAt?: Date;
  /** A timestamp showing the speaker's last update. */
  updatedAt?: Date;
  /**
   * The timestamp when the speaker was last accessed for enrollment, re-enrollment or a successful
   * authentication. This timestamp is accurate to one hour.
   */
  lastAccessedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const speakerSummarySchema: Schema<SpeakerSummary> = s.object<SpeakerSummary>(
  {
    domainId: s.optional(s.string()),
    customerSpeakerId: s.optional(s.string()),
    generatedSpeakerId: s.optional(s.string()),
    status: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    lastAccessedAt: s.optional(s.dateTime()),
    _keysMap: {
      domainId: "DomainId",
      customerSpeakerId: "CustomerSpeakerId",
      generatedSpeakerId: "GeneratedSpeakerId",
      status: "Status",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      lastAccessedAt: "LastAccessedAt",
    },
  },
  { additionalProperties: s.json() },
);
