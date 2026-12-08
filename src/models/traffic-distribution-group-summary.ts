import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusTrafficDistributionGroupSummarySchema,
  type StatusTrafficDistributionGroupSummary,
} from "./status-traffic-distribution-group-summary.js";

export type TrafficDistributionGroupSummary = {
  /**
   * The identifier of the traffic distribution group. This can be the ID or the ARN if the API is
   * being called in the Region where the traffic distribution group was created. The ARN must be
   * provided if the call is from the replicated Region.
   */
  id?: string;
  /** The Amazon Resource Name (ARN) of the traffic distribution group. */
  arn?: string;
  /** The name of the traffic distribution group. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the instance. */
  instanceArn?: string;
  /**
   * The status of the traffic distribution group. CREATION_IN_PROGRESS means the previous
   * CreateTrafficDistributionGroup operation is still in progress and has not yet completed. ACTIVE
   * means the previous CreateTrafficDistributionGroup operation has succeeded. CREATION_FAILED
   * indicates that the previous CreateTrafficDistributionGroup operation has failed.
   * PENDING_DELETION means the previous DeleteTrafficDistributionGroup operation is still in
   * progress and has not yet completed. DELETION_FAILED means the previous
   * DeleteTrafficDistributionGroup operation has failed. UPDATE_IN_PROGRESS means the prev
   */
  status?: StatusTrafficDistributionGroupSummary;
  /**
   * Whether this is the default traffic distribution group created during instance replication. The
   * default traffic distribution group cannot be deleted by the DeleteTrafficDistributionGroup API.
   * The default traffic distribution group is deleted as part of the process for deleting a
   * replica.
   */
  isDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficDistributionGroupSummarySchema: Schema<TrafficDistributionGroupSummary> =
  s.object<TrafficDistributionGroupSummary>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      instanceArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusTrafficDistributionGroupSummarySchema)),
      isDefault: s.optional(s.boolean()),
      _keysMap: {
        id: "Id",
        arn: "Arn",
        name: "Name",
        instanceArn: "InstanceArn",
        status: "Status",
        isDefault: "IsDefault",
      },
    },
    { additionalProperties: s.json() },
  );
