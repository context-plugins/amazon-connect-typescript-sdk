import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppIntegrationsInvalidRequestException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appIntegrationsInvalidRequestExceptionSchema: Schema<AppIntegrationsInvalidRequestException> =
  s.object<AppIntegrationsInvalidRequestException>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
