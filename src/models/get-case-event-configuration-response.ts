import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventBridgeConfigurationSchema,
  type EventBridgeConfiguration,
} from "./event-bridge-configuration.js";

export type GetCaseEventConfigurationResponse = {
  eventBridge: EventBridgeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCaseEventConfigurationResponseSchema: Schema<GetCaseEventConfigurationResponse> =
  s.object<GetCaseEventConfigurationResponse>(
    {
      eventBridge: eventBridgeConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
