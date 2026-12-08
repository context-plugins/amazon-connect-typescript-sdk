import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelMediaConcurrencySchema, type ChannelMediaConcurrency } from "./channel-media-concurrency.js";
import { crossChannelBehaviorSchema, type CrossChannelBehavior } from "./cross-channel-behavior.js";
import { workloadTypeConcurrencySchema, type WorkloadTypeConcurrency } from "./workload-type-concurrency.js";

export type MediaConcurrency = {
  /** The channels that agents can handle in the Contact Control Panel (CCP). */
  channel: ChannelMediaConcurrency;
  /**
   * The number of contacts an agent can have on a channel simultaneously. Valid Range for VOICE:
   * Minimum value of 1. Maximum value of 1. Valid Range for CHAT: Minimum value of 1. Maximum value
   * of 10. Valid Range for TASK: Minimum value of 1. Maximum value of 10.
   */
  concurrency?: number;
  crossChannelBehavior?: CrossChannelBehavior;
  /**
   * Defines the list of workload type concurrency configurations for a channel. When provided,
   * enables granular concurrency control based on workload type values.
   */
  workloadTypeConcurrencies?: WorkloadTypeConcurrency[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConcurrencySchema: Schema<MediaConcurrency> = s.object<MediaConcurrency>(
  {
    channel: channelMediaConcurrencySchema,
    concurrency: s.optional(s.int()),
    crossChannelBehavior: s.optional(s.lazy(() => crossChannelBehaviorSchema)),
    workloadTypeConcurrencies: s.optional(s.array(s.lazy(() => workloadTypeConcurrencySchema))),
    _keysMap: {
      channel: "Channel",
      concurrency: "Concurrency",
      crossChannelBehavior: "CrossChannelBehavior",
      workloadTypeConcurrencies: "WorkloadTypeConcurrencies",
    },
  },
  { additionalProperties: s.json() },
);
