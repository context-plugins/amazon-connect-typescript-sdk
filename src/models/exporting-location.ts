import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ExportingLocationSchema, type S3ExportingLocation } from "./s3-exporting-location.js";

export type ExportingLocation = {
  s3Exporting?: S3ExportingLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportingLocationSchema: Schema<ExportingLocation> = s.object<ExportingLocation>(
  {
    s3Exporting: s.optional(s.lazy(() => s3ExportingLocationSchema)),
    _keysMap: {
      s3Exporting: "S3Exporting",
    },
  },
  { additionalProperties: s.json() },
);
