import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";
import {
  replicationConfigurationSchema,
  type ReplicationConfiguration,
} from "./replication-configuration.js";

export type DescribeInstanceResponse = {
  instance?: Instance;
  replicationConfiguration?: ReplicationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceResponseSchema: Schema<DescribeInstanceResponse> =
  s.object<DescribeInstanceResponse>(
    {
      instance: s.optional(s.lazy(() => instanceSchema)),
      replicationConfiguration: s.optional(s.lazy(() => replicationConfigurationSchema)),
      _keysMap: {
        instance: "Instance",
        replicationConfiguration: "ReplicationConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
