import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userProficiencySchema, type UserProficiency } from "./user-proficiency.js";

export type UsersAssociateProficienciesRequest = {
  /** The proficiencies to associate with the user. */
  userProficiencies: UserProficiency[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersAssociateProficienciesRequestSchema: Schema<UsersAssociateProficienciesRequest> =
  s.object<UsersAssociateProficienciesRequest>(
    {
      userProficiencies: s.array(s.lazy(() => userProficiencySchema)),
      _keysMap: {
        userProficiencies: "UserProficiencies",
      },
    },
    { additionalProperties: s.json() },
  );
