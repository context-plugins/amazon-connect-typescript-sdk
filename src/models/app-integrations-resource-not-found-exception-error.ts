import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppIntegrationsResourceNotFoundExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appIntegrationsResourceNotFoundExceptionErrorSchema: Schema<AppIntegrationsResourceNotFoundExceptionError> =
  s.object<AppIntegrationsResourceNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
