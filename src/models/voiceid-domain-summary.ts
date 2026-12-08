import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverSideEncryptionConfigurationSchema,
  type ServerSideEncryptionConfiguration,
} from "./server-side-encryption-configuration.js";
import {
  serverSideEncryptionUpdateDetailsSchema,
  type ServerSideEncryptionUpdateDetails,
} from "./server-side-encryption-update-details.js";
import { watchlistDetailsSchema, type WatchlistDetails } from "./watchlist-details.js";

export type VoiceidDomainSummary = {
  /** The identifier of the domain. */
  domainId?: string;
  /** The Amazon Resource Name (ARN) for the domain. */
  arn?: string;
  /** The client-provided name for the domain. */
  name?: string;
  /** The description of the domain. */
  description?: string;
  /** The current status of the domain. */
  domainStatus?: string;
  serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  /** The timestamp of when the domain was created. */
  createdAt?: Date;
  /** The timestamp of when the domain was last updated. */
  updatedAt?: Date;
  serverSideEncryptionUpdateDetails?: ServerSideEncryptionUpdateDetails;
  watchlistDetails?: WatchlistDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voiceidDomainSummarySchema: Schema<VoiceidDomainSummary> = s.object<VoiceidDomainSummary>(
  {
    domainId: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    domainStatus: s.optional(s.string()),
    serverSideEncryptionConfiguration: s.optional(s.lazy(() => serverSideEncryptionConfigurationSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    serverSideEncryptionUpdateDetails: s.optional(s.lazy(() => serverSideEncryptionUpdateDetailsSchema)),
    watchlistDetails: s.optional(s.lazy(() => watchlistDetailsSchema)),
    _keysMap: {
      domainId: "DomainId",
      arn: "Arn",
      name: "Name",
      description: "Description",
      domainStatus: "DomainStatus",
      serverSideEncryptionConfiguration: "ServerSideEncryptionConfiguration",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      serverSideEncryptionUpdateDetails: "ServerSideEncryptionUpdateDetails",
      watchlistDetails: "WatchlistDetails",
    },
  },
  { additionalProperties: s.json() },
);
