import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectTypeFieldSchema, type ObjectTypeField } from "./object-type-field.js";

export type DomainsUploadJobsRequest = {
  /** The unique name of the upload job. Could be a file name to identify the upload job. */
  displayName: string;
  /**
   * The mapping between CSV Columns and Profile Object attributes. A map of the name and ObjectType
   * field.
   */
  fields: Record<string, ObjectTypeField>;
  /** The unique key columns for de-duping the profiles used to map data to the profile. */
  uniqueKey: string;
  /**
   * The expiry duration for the profiles ingested with the job. If not provided, the system default
   * of 2 weeks is used.
   */
  dataExpiry?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsUploadJobsRequestSchema: Schema<DomainsUploadJobsRequest> =
  s.object<DomainsUploadJobsRequest>(
    {
      displayName: s.string(),
      fields: s.record(
        s.string(),
        s.lazy(() => objectTypeFieldSchema),
      ),
      uniqueKey: s.string(),
      dataExpiry: s.optional(s.int()),
      _keysMap: {
        displayName: "DisplayName",
        fields: "Fields",
        uniqueKey: "UniqueKey",
        dataExpiry: "DataExpiry",
      },
    },
    { additionalProperties: s.json() },
  );
