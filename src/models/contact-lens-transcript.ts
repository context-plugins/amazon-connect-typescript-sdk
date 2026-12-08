import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { issueDetectedSchema, type IssueDetected } from "./issue-detected.js";
import { sentimentSchema, type Sentiment } from "./sentiment.js";

export type ContactLensTranscript = {
  /** The identifier of the transcript. */
  id: string;
  /** The identifier of the participant. Valid values are CUSTOMER or AGENT. */
  participantId: string;
  /** The role of participant. For example, is it a customer, agent, or system. */
  participantRole: string;
  /** The content of the transcript. */
  content: string;
  /** The beginning offset in the contact for this transcript. */
  beginOffsetMillis: number;
  /** The end offset in the contact for this transcript. */
  endOffsetMillis: number;
  /** The sentiment detected for this piece of transcript. */
  sentiment?: Sentiment;
  /** List of positions where issues were detected on the transcript. */
  issuesDetected?: IssueDetected[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactLensTranscriptSchema: Schema<ContactLensTranscript> = s.object<ContactLensTranscript>(
  {
    id: s.string(),
    participantId: s.string(),
    participantRole: s.string(),
    content: s.string(),
    beginOffsetMillis: s.int(),
    endOffsetMillis: s.int(),
    sentiment: s.optional(s.lazy(() => sentimentSchema)),
    issuesDetected: s.optional(s.array(s.lazy(() => issueDetectedSchema))),
    _keysMap: {
      id: "Id",
      participantId: "ParticipantId",
      participantRole: "ParticipantRole",
      content: "Content",
      beginOffsetMillis: "BeginOffsetMillis",
      endOffsetMillis: "EndOffsetMillis",
      sentiment: "Sentiment",
      issuesDetected: "IssuesDetected",
    },
  },
  { additionalProperties: s.json() },
);
