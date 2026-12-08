import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Only supported type is AI_AGENT. */
export const EntityTypeUser = {
  User: "USER",
  AiAgent: "AI_AGENT",
} as const;
export type EntityTypeUser = (typeof EntityTypeUser)[keyof typeof EntityTypeUser] | (string & {});

export const entityTypeUserSchema: EnumSchema<EntityTypeUser> = s.enumOf<EntityTypeUser>(EntityTypeUser);
