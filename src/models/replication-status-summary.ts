import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationStatusSchema, type ReplicationStatus } from "./replication-status.js";

export type ReplicationStatusSummary = {
  /**
   * The Amazon Web Services Region. This can be either the source or the replica Region, depending
   * where it appears in the summary list.
   */
  region?: string;
  /** The state of the replication. */
  replicationStatus?: ReplicationStatus;
  /**
   * A description of the replication status. Use this information to resolve any issues that are
   * preventing the successful replication of your Connect Customer instance to another Region.
   */
  replicationStatusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationStatusSummarySchema: Schema<ReplicationStatusSummary> =
  s.object<ReplicationStatusSummary>(
    {
      region: s.optional(s.string()),
      replicationStatus: s.optional(s.lazy(() => replicationStatusSchema)),
      replicationStatusReason: s.optional(s.string()),
      _keysMap: {
        region: "Region",
        replicationStatus: "ReplicationStatus",
        replicationStatusReason: "ReplicationStatusReason",
      },
    },
    { additionalProperties: s.json() },
  );
