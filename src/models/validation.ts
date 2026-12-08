import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationEnumSchema, type ValidationEnum } from "./validation-enum.js";

export type Validation = {
  /**
   * The minimum number of characters a text value can contain. Applies to TEXT value type and
   * values within a TEXT_LIST. Must be less than or equal to MaxLength.
   */
  minLength?: number;
  /**
   * The maximum number of characters a text value can contain. Applies to TEXT value type and
   * values within a TEXT_LIST. Must be greater than or equal to MinLength.
   */
  maxLength?: number;
  /**
   * The minimum number of values in a list. Must be an integer greater than or equal to 0 and less
   * than or equal to MaxValues. Applies to all list types.
   */
  minValues?: number;
  /**
   * The maximum number of values in a list. Must be an integer greater than or equal to 0 and
   * greater than or equal to MinValues. Applies to all list types.
   */
  maxValues?: number;
  /**
   * Boolean that defaults to false. Applies to text lists and text primary attributes. When true,
   * enforces case-insensitive uniqueness for primary attributes and allows case-insensitive
   * lookups.
   */
  ignoreCase?: boolean;
  /**
   * The smallest inclusive numeric value for NUMBER value type. Cannot be provided when
   * ExclusiveMinimum is also provided. Must be less than or equal to Maximum and less than
   * ExclusiveMaximum. Applies to NUMBER and values within NUMBER_LIST.
   */
  minimum?: number;
  /**
   * The largest inclusive numeric value for NUMBER value type. Can be provided alongside
   * ExclusiveMaximum where both operate independently. Must be greater than or equal to Minimum and
   * greater than ExclusiveMinimum. Applies to NUMBER and values within NUMBER_LIST.
   */
  maximum?: number;
  /**
   * The smallest exclusive numeric value for NUMBER value type. Can be provided alongside Minimum
   * where both operate independently. Must be less than ExclusiveMaximum and Maximum. Applies to
   * NUMBER and values within NUMBER_LIST.
   */
  exclusiveMinimum?: number;
  /**
   * The largest exclusive numeric value for NUMBER value type. Can be provided alongside Maximum
   * where both operate independently. Must be greater than ExclusiveMinimum and Minimum. Applies to
   * NUMBER and values within NUMBER_LIST.
   */
  exclusiveMaximum?: number;
  /**
   * Specifies that numeric values must be multiples of this number. Must be greater than 0. The
   * result of dividing a value by this multiple must result in an integer. Applies to NUMBER and
   * values within NUMBER_LIST.
   */
  multipleOf?: number;
  enum?: ValidationEnum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationSchema: Schema<Validation> = s.object<Validation>(
  {
    minLength: s.optional(s.int()),
    maxLength: s.optional(s.int()),
    minValues: s.optional(s.int()),
    maxValues: s.optional(s.int()),
    ignoreCase: s.optional(s.boolean()),
    minimum: s.optional(s.float64()),
    maximum: s.optional(s.float64()),
    exclusiveMinimum: s.optional(s.float64()),
    exclusiveMaximum: s.optional(s.float64()),
    multipleOf: s.optional(s.float64()),
    enum: s.optional(s.lazy(() => validationEnumSchema)),
    _keysMap: {
      minLength: "MinLength",
      maxLength: "MaxLength",
      minValues: "MinValues",
      maxValues: "MaxValues",
      ignoreCase: "IgnoreCase",
      minimum: "Minimum",
      maximum: "Maximum",
      exclusiveMinimum: "ExclusiveMinimum",
      exclusiveMaximum: "ExclusiveMaximum",
      multipleOf: "MultipleOf",
      enum: "Enum",
    },
  },
  { additionalProperties: s.json() },
);
