import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelPersistentConnectionConfigSchema,
  type ChannelPersistentConnectionConfig,
} from "./channel-persistent-connection-config.js";

export type PersistentConnectionConfig = {
  /**
   * Configuration settings for persistent connection. Only VOICE is supported for this data type.
   */
  channel: ChannelPersistentConnectionConfig;
  /**
   * Indicates whether persistent connection is enabled. When enabled, the agent's connection is
   * maintained after a call ends, enabling subsequent calls to connect faster.
   */
  persistentConnection: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const persistentConnectionConfigSchema: Schema<PersistentConnectionConfig> =
  s.object<PersistentConnectionConfig>(
    {
      channel: channelPersistentConnectionConfigSchema,
      persistentConnection: s.boolean(),
      _keysMap: {
        channel: "Channel",
        persistentConnection: "PersistentConnection",
      },
    },
    { additionalProperties: s.json() },
  );
