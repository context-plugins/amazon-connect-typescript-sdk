import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedUserActionSchema, type AllowedUserAction } from "./allowed-user-action.js";
import { postAcceptTimeoutConfigSchema, type PostAcceptTimeoutConfig } from "./post-accept-timeout-config.js";

export type Preview = {
  postAcceptTimeoutConfig: PostAcceptTimeoutConfig;
  /** The actions the agent can perform after accepting the preview outbound contact. */
  allowedUserActions: AllowedUserAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const previewSchema: Schema<Preview> = s.object<Preview>(
  {
    postAcceptTimeoutConfig: postAcceptTimeoutConfigSchema,
    allowedUserActions: s.array(s.lazy(() => allowedUserActionSchema)),
    _keysMap: {
      postAcceptTimeoutConfig: "PostAcceptTimeoutConfig",
      allowedUserActions: "AllowedUserActions",
    },
  },
  { additionalProperties: s.json() },
);
