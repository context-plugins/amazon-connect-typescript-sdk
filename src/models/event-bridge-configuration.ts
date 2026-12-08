import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventIncludedDataSchema, type EventIncludedData } from "./event-included-data.js";

export type EventBridgeConfiguration = {
  /** Indicates whether the to broadcast case event data to the customer. */
  enabled: boolean;
  includedData?: EventIncludedData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventBridgeConfigurationSchema: Schema<EventBridgeConfiguration> =
  s.object<EventBridgeConfiguration>(
    {
      enabled: s.boolean(),
      includedData: s.optional(s.lazy(() => eventIncludedDataSchema)),
    },
    { additionalProperties: s.json() },
  );
