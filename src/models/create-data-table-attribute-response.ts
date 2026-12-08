import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";

export type CreateDataTableAttributeResponse = {
  /**
   * The name of the created attribute since it also serves as the identifier. This could be
   * different than the parameter passed in since it will be trimmed for whitespace.
   */
  name: string;
  /** The unique identifier assigned to the created attribute. */
  attributeId?: string;
  lockVersion: DataTableLockVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataTableAttributeResponseSchema: Schema<CreateDataTableAttributeResponse> =
  s.object<CreateDataTableAttributeResponse>(
    {
      name: s.string(),
      attributeId: s.optional(s.string()),
      lockVersion: dataTableLockVersionSchema,
      _keysMap: {
        name: "Name",
        attributeId: "AttributeId",
        lockVersion: "LockVersion",
      },
    },
    { additionalProperties: s.json() },
  );
