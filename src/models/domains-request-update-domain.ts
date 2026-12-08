import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataStoreRequestSchema, type DataStoreRequest } from "./data-store-request.js";
import { matchingRequestSchema, type MatchingRequest } from "./matching-request.js";
import {
  ruleBasedMatchingRequestSchema,
  type RuleBasedMatchingRequest,
} from "./rule-based-matching-request.js";

export type DomainsRequestUpdateDomain = {
  /** The default number of days until the data within the domain expires. */
  defaultExpirationDays?: number;
  /**
   * The default encryption key, which is an AWS managed key, is used when no specific type of
   * encryption key is specified. It is used to encrypt all data before it is placed in permanent or
   * semi-permanent storage. If specified as an empty string, it will clear any existing value.
   */
  defaultEncryptionKey?: string;
  /**
   * The URL of the SQS dead letter queue, which is used for reporting errors associated with
   * ingesting data from third party applications. If specified as an empty string, it will clear
   * any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage
   * operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.
   */
  deadLetterQueueUrl?: string;
  matching?: MatchingRequest;
  ruleBasedMatching?: RuleBasedMatchingRequest;
  dataStore?: DataStoreRequest;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsRequestUpdateDomainSchema: Schema<DomainsRequestUpdateDomain> =
  s.object<DomainsRequestUpdateDomain>(
    {
      defaultExpirationDays: s.optional(s.int()),
      defaultEncryptionKey: s.optional(s.string()),
      deadLetterQueueUrl: s.optional(s.string()),
      matching: s.optional(s.lazy(() => matchingRequestSchema)),
      ruleBasedMatching: s.optional(s.lazy(() => ruleBasedMatchingRequestSchema)),
      dataStore: s.optional(s.lazy(() => dataStoreRequestSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        defaultExpirationDays: "DefaultExpirationDays",
        defaultEncryptionKey: "DefaultEncryptionKey",
        deadLetterQueueUrl: "DeadLetterQueueUrl",
        matching: "Matching",
        ruleBasedMatching: "RuleBasedMatching",
        dataStore: "DataStore",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
