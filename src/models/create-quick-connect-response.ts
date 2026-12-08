import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateQuickConnectResponse = {
  /** The Amazon Resource Name (ARN) for the quick connect. */
  quickConnectArn?: string;
  /** The identifier for the quick connect. */
  quickConnectId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createQuickConnectResponseSchema: Schema<CreateQuickConnectResponse> =
  s.object<CreateQuickConnectResponse>(
    {
      quickConnectArn: s.optional(s.string()),
      quickConnectId: s.optional(s.string()),
      _keysMap: {
        quickConnectArn: "QuickConnectARN",
        quickConnectId: "QuickConnectId",
      },
    },
    { additionalProperties: s.json() },
  );
