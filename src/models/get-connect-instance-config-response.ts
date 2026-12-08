import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceConfigSchema, type InstanceConfig } from "./instance-config.js";

export type GetConnectInstanceConfigResponse = {
  connectInstanceConfig?: InstanceConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectInstanceConfigResponseSchema: Schema<GetConnectInstanceConfigResponse> =
  s.object<GetConnectInstanceConfigResponse>(
    {
      connectInstanceConfig: s.optional(s.lazy(() => instanceConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
