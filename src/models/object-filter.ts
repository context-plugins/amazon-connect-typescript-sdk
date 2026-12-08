import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ObjectFilter = {
  /**
   * A searchable identifier of a profile object. The predefined keys you can use to search for
   * _asset include: _assetId, _assetName, and _serialNumber. The predefined keys you can use to
   * search for _case include: _caseId. The predefined keys you can use to search for _order
   * include: _orderId.
   */
  keyName: string;
  /** A list of key values. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const objectFilterSchema: Schema<ObjectFilter> = s.object<ObjectFilter>(
  {
    keyName: s.string(),
    values: s.array(s.string()),
    _keysMap: {
      keyName: "KeyName",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
