import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conversationalAnalyticsSchema, type ConversationalAnalytics } from "./conversational-analytics.js";

export type ContactLens = {
  conversationalAnalytics?: ConversationalAnalytics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactLensSchema: Schema<ContactLens> = s.object<ContactLens>(
  {
    conversationalAnalytics: s.optional(s.lazy(() => conversationalAnalyticsSchema)),
    _keysMap: {
      conversationalAnalytics: "ConversationalAnalytics",
    },
  },
  { additionalProperties: s.json() },
);
