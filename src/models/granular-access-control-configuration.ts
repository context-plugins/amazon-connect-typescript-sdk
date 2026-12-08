import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTableAccessControlConfigurationSchema,
  type DataTableAccessControlConfiguration,
} from "./data-table-access-control-configuration.js";

export type GranularAccessControlConfiguration = {
  dataTableAccessControlConfiguration?: DataTableAccessControlConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const granularAccessControlConfigurationSchema: Schema<GranularAccessControlConfiguration> =
  s.object<GranularAccessControlConfiguration>(
    {
      dataTableAccessControlConfiguration: s.optional(
        s.lazy(() => dataTableAccessControlConfigurationSchema),
      ),
      _keysMap: {
        dataTableAccessControlConfiguration: "DataTableAccessControlConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
