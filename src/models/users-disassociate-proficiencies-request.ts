import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userProficiencyDisassociateSchema,
  type UserProficiencyDisassociate,
} from "./user-proficiency-disassociate.js";

export type UsersDisassociateProficienciesRequest = {
  /** The proficiencies to disassociate from the user. */
  userProficiencies: UserProficiencyDisassociate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersDisassociateProficienciesRequestSchema: Schema<UsersDisassociateProficienciesRequest> =
  s.object<UsersDisassociateProficienciesRequest>(
    {
      userProficiencies: s.array(s.lazy(() => userProficiencyDisassociateSchema)),
      _keysMap: {
        userProficiencies: "UserProficiencies",
      },
    },
    { additionalProperties: s.json() },
  );
