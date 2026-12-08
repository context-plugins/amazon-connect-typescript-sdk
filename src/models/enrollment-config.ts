import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enrollmentJobFraudDetectionConfigSchema,
  type EnrollmentJobFraudDetectionConfig,
} from "./enrollment-job-fraud-detection-config.js";

export type EnrollmentConfig = {
  /**
   * The action to take when the specified speaker is already enrolled in the specified domain. The
   * default value is SKIP, which skips the enrollment for the existing speaker. Setting the value
   * to OVERWRITE replaces the existing voice prints and enrollment audio stored for that speaker
   * with new data generated from the latest audio.
   */
  existingEnrollmentAction?: string;
  fraudDetectionConfig?: EnrollmentJobFraudDetectionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrollmentConfigSchema: Schema<EnrollmentConfig> = s.object<EnrollmentConfig>(
  {
    existingEnrollmentAction: s.optional(s.string()),
    fraudDetectionConfig: s.optional(s.lazy(() => enrollmentJobFraudDetectionConfigSchema)),
    _keysMap: {
      existingEnrollmentAction: "ExistingEnrollmentAction",
      fraudDetectionConfig: "FraudDetectionConfig",
    },
  },
  { additionalProperties: s.json() },
);
