import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Configures the AttributeMatchingModel, you can either choose ONE_TO_ONE or MANY_TO_MANY. */
export const AttributeMatchingModel = {
  OneToOne: "ONE_TO_ONE",
  ManyToMany: "MANY_TO_MANY",
} as const;
export type AttributeMatchingModel =
  | (typeof AttributeMatchingModel)[keyof typeof AttributeMatchingModel]
  | (string & {});

export const attributeMatchingModelSchema: EnumSchema<AttributeMatchingModel> =
  s.enumOf<AttributeMatchingModel>(AttributeMatchingModel);
