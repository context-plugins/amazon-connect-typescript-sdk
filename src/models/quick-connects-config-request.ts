import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quickConnectConfigSchema, type QuickConnectConfig } from "./quick-connect-config.js";

export type QuickConnectsConfigRequest = {
  quickConnectConfig: QuickConnectConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quickConnectsConfigRequestSchema: Schema<QuickConnectsConfigRequest> =
  s.object<QuickConnectsConfigRequest>(
    {
      quickConnectConfig: quickConnectConfigSchema,
      _keysMap: {
        quickConnectConfig: "QuickConnectConfig",
      },
    },
    { additionalProperties: s.json() },
  );
