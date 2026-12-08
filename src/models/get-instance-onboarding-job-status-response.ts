import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceOnboardingJobStatusSchema,
  type InstanceOnboardingJobStatus,
} from "./instance-onboarding-job-status.js";

export type GetInstanceOnboardingJobStatusResponse = {
  connectInstanceOnboardingJobStatus?: InstanceOnboardingJobStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceOnboardingJobStatusResponseSchema: Schema<GetInstanceOnboardingJobStatusResponse> =
  s.object<GetInstanceOnboardingJobStatusResponse>(
    {
      connectInstanceOnboardingJobStatus: s.optional(s.lazy(() => instanceOnboardingJobStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
