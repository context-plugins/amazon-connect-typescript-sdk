import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  crossChannelWorkloadBehaviorSchema,
  type CrossChannelWorkloadBehavior,
} from "./cross-channel-workload-behavior.js";

export type WorkloadTypeConcurrency = {
  /** The value of the workload type. */
  workloadType: string;
  /**
   * The maximum number of contacts an agent can handle simultaneously for a specific channel and
   * workload type combination. Valid Range for VOICE: Minimum value of 1. Maximum value of 1. Valid
   * Range for CHAT: Minimum value of 1. Maximum value of 10. Valid Range for TASK: Minimum value of
   * 1. Maximum value of 10.
   */
  concurrency: number;
  crossChannelWorkloadBehavior?: CrossChannelWorkloadBehavior;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workloadTypeConcurrencySchema: Schema<WorkloadTypeConcurrency> =
  s.object<WorkloadTypeConcurrency>(
    {
      workloadType: s.string(),
      concurrency: s.int(),
      crossChannelWorkloadBehavior: s.optional(s.lazy(() => crossChannelWorkloadBehaviorSchema)),
      _keysMap: {
        workloadType: "WorkloadType",
        concurrency: "Concurrency",
        crossChannelWorkloadBehavior: "CrossChannelWorkloadBehavior",
      },
    },
    { additionalProperties: s.json() },
  );
