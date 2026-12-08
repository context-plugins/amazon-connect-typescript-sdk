import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceReplicationStatus = {
  /** The Amazon Web Services Region that the replication status applies to. */
  region: string;
  /**
   * The replication status of the resource type in the Region, such as ENABLED, BLOCKED, or
   * DISABLED.
   */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceReplicationStatusSchema: Schema<ResourceReplicationStatus> =
  s.object<ResourceReplicationStatus>(
    {
      region: s.string(),
      status: s.string(),
      _keysMap: {
        region: "Region",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
