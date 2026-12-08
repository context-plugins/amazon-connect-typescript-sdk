import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventParametersSchema, type EventParameters } from "./event-parameters.js";

export type EventsConfig = {
  /**
   * A list of event parameters configurations that specify how different event types should be
   * handled.
   */
  eventParametersList: EventParameters[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventsConfigSchema: Schema<EventsConfig> = s.object<EventsConfig>(
  {
    eventParametersList: s.array(s.lazy(() => eventParametersSchema)),
    _keysMap: {
      eventParametersList: "EventParametersList",
    },
  },
  { additionalProperties: s.json() },
);
