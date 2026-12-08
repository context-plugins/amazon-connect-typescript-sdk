import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the replication. */
export const ReplicationStatus = {
  InstanceReplicationComplete: "INSTANCE_REPLICATION_COMPLETE",
  InstanceReplicationInProgress: "INSTANCE_REPLICATION_IN_PROGRESS",
  InstanceReplicationFailed: "INSTANCE_REPLICATION_FAILED",
  InstanceReplicaDeleting: "INSTANCE_REPLICA_DELETING",
  InstanceReplicationDeletionFailed: "INSTANCE_REPLICATION_DELETION_FAILED",
  ResourceReplicationNotStarted: "RESOURCE_REPLICATION_NOT_STARTED",
} as const;
export type ReplicationStatus = (typeof ReplicationStatus)[keyof typeof ReplicationStatus] | (string & {});

export const replicationStatusSchema: EnumSchema<ReplicationStatus> =
  s.enumOf<ReplicationStatus>(ReplicationStatus);
