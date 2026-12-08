import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SalesforceSourceProperties = {
  /** The object specified in the Salesforce flow source. */
  object: string;
  /**
   * The flag that enables dynamic fetching of new (recently added) fields in the Salesforce objects
   * while running a flow.
   */
  enableDynamicFieldUpdate?: boolean;
  /** Indicates whether Amazon AppFlow includes deleted files in the flow run. */
  includeDeletedRecords?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceSourcePropertiesSchema: Schema<SalesforceSourceProperties> =
  s.object<SalesforceSourceProperties>(
    {
      object: s.string(),
      enableDynamicFieldUpdate: s.optional(s.boolean()),
      includeDeletedRecords: s.optional(s.boolean()),
      _keysMap: {
        object: "Object",
        enableDynamicFieldUpdate: "EnableDynamicFieldUpdate",
        includeDeletedRecords: "IncludeDeletedRecords",
      },
    },
    { additionalProperties: s.json() },
  );
