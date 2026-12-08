import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appflowIntegrationSchema, type AppflowIntegration } from "./appflow-integration.js";

export type ProfileIntegrationConfig = {
  appflowIntegration?: AppflowIntegration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileIntegrationConfigSchema: Schema<ProfileIntegrationConfig> =
  s.object<ProfileIntegrationConfig>(
    {
      appflowIntegration: s.optional(s.lazy(() => appflowIntegrationSchema)),
      _keysMap: {
        appflowIntegration: "AppflowIntegration",
      },
    },
    { additionalProperties: s.json() },
  );
