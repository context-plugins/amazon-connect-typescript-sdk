import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketoSchema, type Marketo } from "./marketo.js";
import { s3Schema, type S3 } from "./s3.js";
import { salesforceSchema, type Salesforce } from "./salesforce.js";
import { serviceNowSchema, type ServiceNow } from "./service-now.js";
import { zendeskSchema, type Zendesk } from "./zendesk.js";

export type ConnectorOperator = {
  /** The operation to be performed on the provided Marketo source fields. */
  marketo?: Marketo;
  /** The operation to be performed on the provided Amazon S3 source fields. */
  s3?: S3;
  /** The operation to be performed on the provided Salesforce source fields. */
  salesforce?: Salesforce;
  /** The operation to be performed on the provided ServiceNow source fields. */
  serviceNow?: ServiceNow;
  /** The operation to be performed on the provided Zendesk source fields. */
  zendesk?: Zendesk;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorOperatorSchema: Schema<ConnectorOperator> = s.object<ConnectorOperator>(
  {
    marketo: s.optional(s.lazy(() => marketoSchema)),
    s3: s.optional(s.lazy(() => s3Schema)),
    salesforce: s.optional(s.lazy(() => salesforceSchema)),
    serviceNow: s.optional(s.lazy(() => serviceNowSchema)),
    zendesk: s.optional(s.lazy(() => zendeskSchema)),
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
