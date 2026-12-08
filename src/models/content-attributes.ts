import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommenderConfigSchema, type RecommenderConfig } from "./recommender-config.js";

export type ContentAttributes = {
  recommenderConfig?: RecommenderConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentAttributesSchema: Schema<ContentAttributes> = s.object<ContentAttributes>(
  {
    recommenderConfig: s.optional(s.lazy(() => recommenderConfigSchema)),
    _keysMap: {
      recommenderConfig: "RecommenderConfig",
    },
  },
  { additionalProperties: s.json() },
);
