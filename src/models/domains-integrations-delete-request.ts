import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsIntegrationsDeleteRequest = {
  /** The URI of the S3 bucket or any other type of data source. */
  uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsIntegrationsDeleteRequestSchema: Schema<DomainsIntegrationsDeleteRequest> =
  s.object<DomainsIntegrationsDeleteRequest>(
    {
      uri: s.string(),
      _keysMap: {
        uri: "Uri",
      },
    },
    { additionalProperties: s.json() },
  );
