import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the source connector type, such as Salesforce, ServiceNow, and Marketo. Indicates
 * source of ingestion.
 */
export const SourceConnectorType = {
  Salesforce: "Salesforce",
  Marketo: "Marketo",
  Zendesk: "Zendesk",
  Servicenow: "Servicenow",
  S3: "S3",
} as const;
export type SourceConnectorType =
  | (typeof SourceConnectorType)[keyof typeof SourceConnectorType]
  | (string & {});

export const sourceConnectorTypeSchema: EnumSchema<SourceConnectorType> =
  s.enumOf<SourceConnectorType>(SourceConnectorType);
