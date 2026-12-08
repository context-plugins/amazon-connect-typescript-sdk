import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppIntegrationsScheduleConfiguration = {
  /**
   * The start date for objects to import in the first flow run as an Unix/epoch timestamp in
   * milliseconds or in ISO-8601 format.
   */
  firstExecutionFrom?: string;
  /** The name of the object to pull from the data source. */
  object?: string;
  /** How often the data should be pulled from data source. */
  scheduleExpression: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appIntegrationsScheduleConfigurationSchema: Schema<AppIntegrationsScheduleConfiguration> =
  s.object<AppIntegrationsScheduleConfiguration>(
    {
      firstExecutionFrom: s.optional(s.string()),
      object: s.optional(s.string()),
      scheduleExpression: s.string(),
      _keysMap: {
        firstExecutionFrom: "FirstExecutionFrom",
        object: "Object",
        scheduleExpression: "ScheduleExpression",
      },
    },
    { additionalProperties: s.json() },
  );
