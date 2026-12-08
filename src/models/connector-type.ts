import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of connector, such as Salesforce, Marketo, and so on. */
export const ConnectorType = {
  Salesforce: "Salesforce",
  Marketo: "Marketo",
  Zendesk: "Zendesk",
  Servicenow: "Servicenow",
  S3: "S3",
} as const;
export type ConnectorType = (typeof ConnectorType)[keyof typeof ConnectorType] | (string & {});

export const connectorTypeSchema: EnumSchema<ConnectorType> = s.enumOf<ConnectorType>(ConnectorType);
