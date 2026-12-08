import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QConnectIntegrationSummary = {
  knowledgeBaseArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const qConnectIntegrationSummarySchema: Schema<QConnectIntegrationSummary> =
  s.object<QConnectIntegrationSummary>(
    {
      knowledgeBaseArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
