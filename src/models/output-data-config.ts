import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputDataConfig = {
  /**
   * The S3 path of the folder where Voice ID writes the job output file. It has a *.out extension.
   * For example, if the input file name is input-file.json and the output folder path is
   * s3://output-bucket/output-folder, the full output file path is
   * s3://output-bucket/output-folder/job-Id/input-file.json.out.
   */
  s3Uri: string;
  /**
   * The identifier of the KMS key you want Voice ID to use to encrypt the output file of a speaker
   * enrollment job/fraudster registration job.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputDataConfigSchema: Schema<OutputDataConfig> = s.object<OutputDataConfig>(
  {
    s3Uri: s.string(),
    kmsKeyId: s.optional(s.string()),
    _keysMap: {
      s3Uri: "S3Uri",
      kmsKeyId: "KmsKeyId",
    },
  },
  { additionalProperties: s.json() },
);
