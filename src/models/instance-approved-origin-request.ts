import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceApprovedOriginRequest = {
  /** The domain to add to your allow list. */
  origin: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceApprovedOriginRequestSchema: Schema<InstanceApprovedOriginRequest> =
  s.object<InstanceApprovedOriginRequest>(
    {
      origin: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        origin: "Origin",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
