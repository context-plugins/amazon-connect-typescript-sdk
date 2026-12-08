import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userProficiencySchema, type UserProficiency } from "./user-proficiency.js";

export type UsersProficienciesRequest = {
  /**
   * The proficiencies to be updated for the user. Proficiencies must first be associated to the
   * user. You can do this using AssociateUserProficiencies API.
   */
  userProficiencies: UserProficiency[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersProficienciesRequestSchema: Schema<UsersProficienciesRequest> =
  s.object<UsersProficienciesRequest>(
    {
      userProficiencies: s.array(s.lazy(() => userProficiencySchema)),
      _keysMap: {
        userProficiencies: "UserProficiencies",
      },
    },
    { additionalProperties: s.json() },
  );
