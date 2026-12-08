import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketoSourcePropertiesSchema, type MarketoSourceProperties } from "./marketo-source-properties.js";
import { s3SourcePropertiesSchema, type S3SourceProperties } from "./s3-source-properties.js";
import {
  salesforceSourcePropertiesSchema,
  type SalesforceSourceProperties,
} from "./salesforce-source-properties.js";
import {
  serviceNowSourcePropertiesSchema,
  type ServiceNowSourceProperties,
} from "./service-now-source-properties.js";
import { zendeskSourcePropertiesSchema, type ZendeskSourceProperties } from "./zendesk-source-properties.js";

export type SourceConnectorProperties = {
  marketo?: MarketoSourceProperties;
  s3?: S3SourceProperties;
  salesforce?: SalesforceSourceProperties;
  serviceNow?: ServiceNowSourceProperties;
  zendesk?: ZendeskSourceProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceConnectorPropertiesSchema: Schema<SourceConnectorProperties> =
  s.object<SourceConnectorProperties>(
    {
      marketo: s.optional(s.lazy(() => marketoSourcePropertiesSchema)),
      s3: s.optional(s.lazy(() => s3SourcePropertiesSchema)),
      salesforce: s.optional(s.lazy(() => salesforceSourcePropertiesSchema)),
      serviceNow: s.optional(s.lazy(() => serviceNowSourcePropertiesSchema)),
      zendesk: s.optional(s.lazy(() => zendeskSourcePropertiesSchema)),
      _keysMap: {
        marketo: "Marketo",
        s3: "S3",
        salesforce: "Salesforce",
        serviceNow: "ServiceNow",
        zendesk: "Zendesk",
      },
    },
    { additionalProperties: s.json() },
  );
