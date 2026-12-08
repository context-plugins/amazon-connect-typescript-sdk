import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeSpeakerEnrollmentJobRequest = {
  /** The identifier of the domain that contains the speaker enrollment job. */
  domainId: string;
  /** The identifier of the speaker enrollment job you are describing. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSpeakerEnrollmentJobRequestSchema: Schema<DescribeSpeakerEnrollmentJobRequest> =
  s.object<DescribeSpeakerEnrollmentJobRequest>(
    {
      domainId: s.string(),
      jobId: s.string(),
      _keysMap: {
        domainId: "DomainId",
        jobId: "JobId",
      },
    },
    { additionalProperties: s.json() },
  );
