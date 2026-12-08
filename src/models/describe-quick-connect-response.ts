import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quickConnectSchema, type QuickConnect } from "./quick-connect.js";

export type DescribeQuickConnectResponse = {
  quickConnect?: QuickConnect;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQuickConnectResponseSchema: Schema<DescribeQuickConnectResponse> =
  s.object<DescribeQuickConnectResponse>(
    {
      quickConnect: s.optional(s.lazy(() => quickConnectSchema)),
      _keysMap: {
        quickConnect: "QuickConnect",
      },
    },
    { additionalProperties: s.json() },
  );
