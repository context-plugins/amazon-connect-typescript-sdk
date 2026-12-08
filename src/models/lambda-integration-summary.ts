import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaIntegrationSummary = {
  functionArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaIntegrationSummarySchema: Schema<LambdaIntegrationSummary> =
  s.object<LambdaIntegrationSummary>(
    {
      functionArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
