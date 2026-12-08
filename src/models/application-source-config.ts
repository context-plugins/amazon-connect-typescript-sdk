import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalUrlConfigSchema, type ExternalUrlConfig } from "./external-url-config.js";

export type ApplicationSourceConfig = {
  externalUrlConfig?: ExternalUrlConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSourceConfigSchema: Schema<ApplicationSourceConfig> =
  s.object<ApplicationSourceConfig>(
    {
      externalUrlConfig: s.optional(s.lazy(() => externalUrlConfigSchema)),
      _keysMap: {
        externalUrlConfig: "ExternalUrlConfig",
      },
    },
    { additionalProperties: s.json() },
  );
