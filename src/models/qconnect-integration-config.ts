import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QConnectIntegrationConfig = {
  knowledgeBaseArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const qConnectIntegrationConfigSchema: Schema<QConnectIntegrationConfig> =
  s.object<QConnectIntegrationConfig>(
    {
      knowledgeBaseArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
