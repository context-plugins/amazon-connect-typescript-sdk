import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeSchema, type Scope } from "./scope.js";

export type ContactHandling = {
  /**
   * Indicates whether the application refreshes for each contact or refreshes only with each new
   * browser session.
   */
  scope?: Scope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactHandlingSchema: Schema<ContactHandling> = s.object<ContactHandling>(
  {
    scope: s.optional(s.lazy(() => scopeSchema)),
    _keysMap: {
      scope: "Scope",
    },
  },
  { additionalProperties: s.json() },
);
