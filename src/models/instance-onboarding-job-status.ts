import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceOnboardingJobStatus = {
  connectInstanceId: string;
  status: string;
  failureCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceOnboardingJobStatusSchema: Schema<InstanceOnboardingJobStatus> =
  s.object<InstanceOnboardingJobStatus>(
    {
      connectInstanceId: s.string(),
      status: s.string(),
      failureCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
