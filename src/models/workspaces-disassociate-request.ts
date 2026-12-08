import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesDisassociateRequest = {
  /** The Amazon Resource Names (ARNs) of the resources to disassociate from the workspace. */
  resourceArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesDisassociateRequestSchema: Schema<WorkspacesDisassociateRequest> =
  s.object<WorkspacesDisassociateRequest>(
    {
      resourceArns: s.array(s.string()),
      _keysMap: {
        resourceArns: "ResourceArns",
      },
    },
    { additionalProperties: s.json() },
  );
