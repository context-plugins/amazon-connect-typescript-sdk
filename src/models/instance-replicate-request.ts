import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceReplicateRequest = {
  /** The Amazon Web Services Region where to replicate the Connect Customer instance. */
  replicaRegion: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** The alias for the replicated instance. The ReplicaAlias must be unique. */
  replicaAlias?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceReplicateRequestSchema: Schema<InstanceReplicateRequest> =
  s.object<InstanceReplicateRequest>(
    {
      replicaRegion: s.string(),
      clientToken: s.optional(s.string()),
      replicaAlias: s.optional(s.string()),
      _keysMap: {
        replicaRegion: "ReplicaRegion",
        clientToken: "ClientToken",
        replicaAlias: "ReplicaAlias",
      },
    },
    { additionalProperties: s.json() },
  );
