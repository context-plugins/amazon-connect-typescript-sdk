import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaIntegrationConfig = {
  functionArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaIntegrationConfigSchema: Schema<LambdaIntegrationConfig> =
  s.object<LambdaIntegrationConfig>(
    {
      functionArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
