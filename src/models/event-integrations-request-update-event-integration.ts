import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventIntegrationsRequestUpdateEventIntegration = {
  /** The description of the event integration. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventIntegrationsRequestUpdateEventIntegrationSchema: Schema<EventIntegrationsRequestUpdateEventIntegration> =
  s.object<EventIntegrationsRequestUpdateEventIntegration>(
    {
      description: s.optional(s.string()),
      _keysMap: {
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
