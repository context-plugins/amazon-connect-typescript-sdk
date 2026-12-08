import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorTypeSchema, type ConnectorType } from "./connector-type.js";
import { incrementalPullConfigSchema, type IncrementalPullConfig } from "./incremental-pull-config.js";
import {
  sourceConnectorPropertiesSchema,
  type SourceConnectorProperties,
} from "./source-connector-properties.js";

export type SourceFlowConfig = {
  /**
   * The name of the AppFlow connector profile. This name must be unique for each connector profile
   * in the AWS account.
   */
  connectorProfileName?: string;
  /** The type of connector, such as Salesforce, Marketo, and so on. */
  connectorType: ConnectorType;
  incrementalPullConfig?: IncrementalPullConfig;
  sourceConnectorProperties: SourceConnectorProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceFlowConfigSchema: Schema<SourceFlowConfig> = s.object<SourceFlowConfig>(
  {
    connectorProfileName: s.optional(s.string()),
    connectorType: connectorTypeSchema,
    incrementalPullConfig: s.optional(s.lazy(() => incrementalPullConfigSchema)),
    sourceConnectorProperties: sourceConnectorPropertiesSchema,
    _keysMap: {
      connectorProfileName: "ConnectorProfileName",
      connectorType: "ConnectorType",
      incrementalPullConfig: "IncrementalPullConfig",
      sourceConnectorProperties: "SourceConnectorProperties",
    },
  },
  { additionalProperties: s.json() },
);
