import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataStoreResponseSchema, type DataStoreResponse } from "./data-store-response.js";
import { domainStatsSchema, type DomainStats } from "./domain-stats.js";
import { matchingResponseSchema, type MatchingResponse } from "./matching-response.js";
import {
  ruleBasedMatchingResponseSchema,
  type RuleBasedMatchingResponse,
} from "./rule-based-matching-response.js";

export type ProfileGetDomainResponse = {
  /** The unique name of the domain. */
  domainName: string;
  /** The default number of days until the data within the domain expires. */
  defaultExpirationDays?: number;
  /**
   * The default encryption key, which is an AWS managed key, is used when no specific type of
   * encryption key is specified. It is used to encrypt all data before it is placed in permanent or
   * semi-permanent storage.
   */
  defaultEncryptionKey?: string;
  /**
   * The URL of the SQS dead letter queue, which is used for reporting errors associated with
   * ingesting data from third party applications.
   */
  deadLetterQueueUrl?: string;
  stats?: DomainStats;
  matching?: MatchingResponse;
  ruleBasedMatching?: RuleBasedMatchingResponse;
  dataStore?: DataStoreResponse;
  /** The timestamp of when the domain was created. */
  createdAt: Date;
  /** The timestamp of when the domain was most recently edited. */
  lastUpdatedAt: Date;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileGetDomainResponseSchema: Schema<ProfileGetDomainResponse> =
  s.object<ProfileGetDomainResponse>(
    {
      domainName: s.string(),
      defaultExpirationDays: s.optional(s.int()),
      defaultEncryptionKey: s.optional(s.string()),
      deadLetterQueueUrl: s.optional(s.string()),
      stats: s.optional(s.lazy(() => domainStatsSchema)),
      matching: s.optional(s.lazy(() => matchingResponseSchema)),
      ruleBasedMatching: s.optional(s.lazy(() => ruleBasedMatchingResponseSchema)),
      dataStore: s.optional(s.lazy(() => dataStoreResponseSchema)),
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        domainName: "DomainName",
        defaultExpirationDays: "DefaultExpirationDays",
        defaultEncryptionKey: "DefaultEncryptionKey",
        deadLetterQueueUrl: "DeadLetterQueueUrl",
        stats: "Stats",
        matching: "Matching",
        ruleBasedMatching: "RuleBasedMatching",
        dataStore: "DataStore",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
