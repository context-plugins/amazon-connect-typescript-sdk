import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  approximateDriftedResourceCountSchema,
  type ApproximateDriftedResourceCount,
} from "./approximate-drifted-resource-count.js";
import { replicationFindingSchema, type ReplicationFinding } from "./replication-finding.js";
import {
  resourceReplicationStatusSchema,
  type ResourceReplicationStatus,
} from "./resource-replication-status.js";

export type ListReplicationFindingsResponse = {
  /**
   * A list of replication findings for the requested resource type. Only findings that require your
   * action are returned, so this list can be empty even when a drift count is nonzero. Results are
   * paginated.
   */
  replicationFindingsList: ReplicationFinding[];
  /**
   * The approximate number of resources of the requested type that are not yet in sync, reported
   * per Amazon Web Services Region. This count is independent of ReplicationFindingsList and can be
   * higher than the number of findings returned. It is eventually consistent and can lag the
   * current state of the instance. Each entry is the ApproximateDriftedResourceCount for one
   * Region; a Region appears only when its count has been computed.
   */
  approximateDriftedResourceCounts?: ApproximateDriftedResourceCount[];
  /**
   * If there are additional results, this is the token for retrieving the next page of
   * ReplicationFindingsList.
   */
  nextToken?: string;
  /**
   * The replication status of the requested resource type in each Amazon Web Services Region across
   * which the Connect Customer instance is deployed for Global Resiliency, with one entry per
   * Region. This set describes the overall replication state for the request and is returned in
   * full on every page of results, so it does not change as you paginate.
   */
  resourceReplicationStatuses?: ResourceReplicationStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReplicationFindingsResponseSchema: Schema<ListReplicationFindingsResponse> =
  s.object<ListReplicationFindingsResponse>(
    {
      replicationFindingsList: s.array(s.lazy(() => replicationFindingSchema)),
      approximateDriftedResourceCounts: s.optional(
        s.array(s.lazy(() => approximateDriftedResourceCountSchema)),
      ),
      nextToken: s.optional(s.string()),
      resourceReplicationStatuses: s.optional(s.array(s.lazy(() => resourceReplicationStatusSchema))),
      _keysMap: {
        replicationFindingsList: "ReplicationFindingsList",
        approximateDriftedResourceCounts: "ApproximateDriftedResourceCounts",
        nextToken: "NextToken",
        resourceReplicationStatuses: "ResourceReplicationStatuses",
      },
    },
    { additionalProperties: s.json() },
  );
