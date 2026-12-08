import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommenderConfig = {
  /** The name of the Amazon Personalize domain that hosts the recommender. */
  domainName: string;
  /** The name of the recommender used to generate the recommendations. */
  recommenderName: string;
  /**
   * A map of contextual key-value pairs supplied to the recommender to influence the
   * recommendations returned.
   */
  context?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommenderConfigSchema: Schema<RecommenderConfig> = s.object<RecommenderConfig>(
  {
    domainName: s.string(),
    recommenderName: s.string(),
    context: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      domainName: "DomainName",
      recommenderName: "RecommenderName",
      context: "Context",
    },
  },
  { additionalProperties: s.json() },
);
