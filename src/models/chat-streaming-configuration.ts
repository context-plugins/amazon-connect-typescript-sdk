import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChatStreamingConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the standard Amazon SNS topic. The Amazon Resource Name (ARN)
   * of the streaming endpoint that is used to publish real-time message streaming for chat
   * conversations.
   */
  streamingEndpointArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatStreamingConfigurationSchema: Schema<ChatStreamingConfiguration> =
  s.object<ChatStreamingConfiguration>(
    {
      streamingEndpointArn: s.string(),
      _keysMap: {
        streamingEndpointArn: "StreamingEndpointArn",
      },
    },
    { additionalProperties: s.json() },
  );
