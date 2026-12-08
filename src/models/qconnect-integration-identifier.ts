import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QConnectIntegrationIdentifier = {
  knowledgeBaseArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const qConnectIntegrationIdentifierSchema: Schema<QConnectIntegrationIdentifier> =
  s.object<QConnectIntegrationIdentifier>(
    {
      knowledgeBaseArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
