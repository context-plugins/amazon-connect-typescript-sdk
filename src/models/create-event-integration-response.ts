import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateEventIntegrationResponse = {
  /** The Amazon Resource Name (ARN) of the event integration. */
  eventIntegrationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEventIntegrationResponseSchema: Schema<CreateEventIntegrationResponse> =
  s.object<CreateEventIntegrationResponse>(
    {
      eventIntegrationArn: s.optional(s.string()),
      _keysMap: {
        eventIntegrationArn: "EventIntegrationArn",
      },
    },
    { additionalProperties: s.json() },
  );
