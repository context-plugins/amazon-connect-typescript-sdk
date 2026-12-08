import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonConnectServiceContactsApiSchema,
  type StateAmazonConnectServiceContactsApi,
} from "./state-amazon-connect-service-contacts-api.js";

export type StateTransition = {
  /** The state of the transition. */
  state?: StateAmazonConnectServiceContactsApi;
  /** The date and time when the state started in UTC time. */
  stateStartTimestamp?: Date;
  /** The date and time when the state ended in UTC time. */
  stateEndTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stateTransitionSchema: Schema<StateTransition> = s.object<StateTransition>(
  {
    state: s.optional(s.lazy(() => stateAmazonConnectServiceContactsApiSchema)),
    stateStartTimestamp: s.optional(s.dateTime()),
    stateEndTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      state: "State",
      stateStartTimestamp: "StateStartTimestamp",
      stateEndTimestamp: "StateEndTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
