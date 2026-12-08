import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAutoMergingPreviewResponse = {
  /** The unique name of the domain. */
  domainName: string;
  /** The number of match groups in the domain that have been reviewed in this preview dry run. */
  numberOfMatchesInSample?: number;
  /** The number of profiles found in this preview dry run. */
  numberOfProfilesInSample?: number;
  /** The number of profiles that would be merged if this wasn't a preview dry run. */
  numberOfProfilesWillBeMerged?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutoMergingPreviewResponseSchema: Schema<GetAutoMergingPreviewResponse> =
  s.object<GetAutoMergingPreviewResponse>(
    {
      domainName: s.string(),
      numberOfMatchesInSample: s.optional(s.int()),
      numberOfProfilesInSample: s.optional(s.int()),
      numberOfProfilesWillBeMerged: s.optional(s.int()),
      _keysMap: {
        domainName: "DomainName",
        numberOfMatchesInSample: "NumberOfMatchesInSample",
        numberOfProfilesInSample: "NumberOfProfilesInSample",
        numberOfProfilesWillBeMerged: "NumberOfProfilesWillBeMerged",
      },
    },
    { additionalProperties: s.json() },
  );
