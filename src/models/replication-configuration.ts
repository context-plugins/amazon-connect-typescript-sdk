import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationStatusSummarySchema,
  type ReplicationStatusSummary,
} from "./replication-status-summary.js";

export type ReplicationConfiguration = {
  /**
   * A list of replication status summaries. The summaries contain details about the replication of
   * configuration information for Connect Customer resources, for each Amazon Web Services Region.
   */
  replicationStatusSummaryList?: ReplicationStatusSummary[];
  /**
   * The Amazon Web Services Region where the source Connect Customer instance was created. This is
   * the Region where the ReplicateInstance API was called to start the replication process.
   */
  sourceRegion?: string;
  /**
   * The URL that is used to sign-in to your Connect Customer instance according to your traffic
   * distribution group configuration. For more information about sign-in and traffic distribution
   * groups, see Important things to know in the Create traffic distribution groups topic in the
   * Connect Customer Administrator Guide.
   */
  globalSignInEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationConfigurationSchema: Schema<ReplicationConfiguration> =
  s.object<ReplicationConfiguration>(
    {
      replicationStatusSummaryList: s.optional(s.array(s.lazy(() => replicationStatusSummarySchema))),
      sourceRegion: s.optional(s.string()),
      globalSignInEndpoint: s.optional(s.string()),
      _keysMap: {
        replicationStatusSummaryList: "ReplicationStatusSummaryList",
        sourceRegion: "SourceRegion",
        globalSignInEndpoint: "GlobalSignInEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
