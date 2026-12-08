import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaIntegrationIdentifier = {
  functionArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaIntegrationIdentifierSchema: Schema<LambdaIntegrationIdentifier> =
  s.object<LambdaIntegrationIdentifier>(
    {
      functionArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
