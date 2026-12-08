import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  appIntegrationsScheduleConfigurationSchema,
  type AppIntegrationsScheduleConfiguration,
} from "./app-integrations-schedule-configuration.js";
import { executionModeSchema, type ExecutionMode } from "./execution-mode.js";
import { onDemandConfigurationSchema, type OnDemandConfiguration } from "./on-demand-configuration.js";

export type ExecutionConfiguration = {
  /** The mode for data import/export execution. */
  executionMode: ExecutionMode;
  onDemandConfiguration?: OnDemandConfiguration;
  scheduleConfiguration?: AppIntegrationsScheduleConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionConfigurationSchema: Schema<ExecutionConfiguration> = s.object<ExecutionConfiguration>(
  {
    executionMode: executionModeSchema,
    onDemandConfiguration: s.optional(s.lazy(() => onDemandConfigurationSchema)),
    scheduleConfiguration: s.optional(s.lazy(() => appIntegrationsScheduleConfigurationSchema)),
    _keysMap: {
      executionMode: "ExecutionMode",
      onDemandConfiguration: "OnDemandConfiguration",
      scheduleConfiguration: "ScheduleConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
