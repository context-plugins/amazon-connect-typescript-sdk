import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  addProfileKeyResponseSchema,
  type AddProfileKeyResponse,
} from "../models/add-profile-key-response.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  batchPutProfileObjectResponseSchema,
  type BatchPutProfileObjectResponse,
} from "../models/batch-put-profile-object-response.js";
import {
  createProfileResponseSchema,
  type CreateProfileResponse,
} from "../models/create-profile-response.js";
import {
  deleteProfileKeyResponseSchema,
  type DeleteProfileKeyResponse,
} from "../models/delete-profile-key-response.js";
import {
  deleteProfileObjectResponseSchema,
  type DeleteProfileObjectResponse,
} from "../models/delete-profile-object-response.js";
import {
  deleteProfileResponseSchema,
  type DeleteProfileResponse,
} from "../models/delete-profile-response.js";
import {
  domainsProfilesHistoryRecordsRequestSchema,
  type DomainsProfilesHistoryRecordsRequest,
} from "../models/domains-profiles-history-records-request.js";
import {
  domainsProfilesKeysDeleteRequestSchema,
  type DomainsProfilesKeysDeleteRequest,
} from "../models/domains-profiles-keys-delete-request.js";
import {
  domainsProfilesKeysRequestSchema,
  type DomainsProfilesKeysRequest,
} from "../models/domains-profiles-keys-request.js";
import {
  domainsProfilesObjectsBatchPutProfileObjectRequestSchema,
  type DomainsProfilesObjectsBatchPutProfileObjectRequest,
} from "../models/domains-profiles-objects-batch-put-profile-object-request.js";
import {
  domainsProfilesObjectsDeleteRequestSchema,
  type DomainsProfilesObjectsDeleteRequest,
} from "../models/domains-profiles-objects-delete-request.js";
import {
  domainsProfilesObjectsMergeRequestSchema,
  type DomainsProfilesObjectsMergeRequest,
} from "../models/domains-profiles-objects-merge-request.js";
import {
  domainsProfilesObjectsRequestPutProfileObjectSchema,
  type DomainsProfilesObjectsRequestPutProfileObject,
} from "../models/domains-profiles-objects-request-put-profile-object.js";
import {
  domainsProfilesObjectsRequestSchema,
  type DomainsProfilesObjectsRequest,
} from "../models/domains-profiles-objects-request.js";
import {
  domainsProfilesRequestUpdateProfileSchema,
  type DomainsProfilesRequestUpdateProfile,
} from "../models/domains-profiles-request-update-profile.js";
import {
  domainsProfilesRequestSchema,
  type DomainsProfilesRequest,
} from "../models/domains-profiles-request.js";
import {
  domainsProfilesSearchRequestSchema,
  type DomainsProfilesSearchRequest,
} from "../models/domains-profiles-search-request.js";
import {
  listProfileHistoryRecordsResponseSchema,
  type ListProfileHistoryRecordsResponse,
} from "../models/list-profile-history-records-response.js";
import {
  listProfileObjectsResponseSchema,
  type ListProfileObjectsResponse,
} from "../models/list-profile-objects-response.js";
import {
  listRuleBasedMatchesResponseSchema,
  type ListRuleBasedMatchesResponse,
} from "../models/list-rule-based-matches-response.js";
import {
  mergeProfilesResponseSchema,
  type MergeProfilesResponse,
} from "../models/merge-profiles-response.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import {
  putProfileObjectResponseSchema,
  type PutProfileObjectResponse,
} from "../models/put-profile-object-response.js";
import {
  searchProfilesResponseSchema,
  type SearchProfilesResponse,
} from "../models/search-profiles-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateProfileResponseSchema,
  type UpdateProfileResponse,
} from "../models/update-profile-response.js";
import type { Servers } from "../servers.js";

export class Profiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Profile Key
   *
   * @remarks
   * Associates a new key value with a specific profile, such as a Contact Record ContactId. A
   * profile object can have a single unique key and any number of additional keys that can be used
   * to identify the profile that it belongs to.
   *
   * @returns Success
   *
   * @throws {@link Profiles.AddProfileKeyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addProfileKey(
    request: Profiles.AddProfileKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<AddProfileKeyResponse, Profiles.AddProfileKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/keys"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesKeysRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addProfileKeyResponseSchema },
        errorFactory: Profiles.AddProfileKeyError,
      },
      options,
    );
  }

  /**
   * Batch Put Profile Object
   *
   * @remarks
   * Adds multiple profile objects to a domain of a given ObjectType in a single API call. When
   * adding a specific profile object, like a Contact Record, an inferred profile can get created if
   * it is not mapped to an existing profile. The resulting profile will only have a phone number
   * populated in the standard ProfileObject. Any additional Contact Records with the same phone
   * number will be mapped to the same inferred profile. When a ProfileObject is created and if a
   * ProfileObjectType already exists for the ProfileObject, it will provide data to a standard
   * profile depending on the ProfileObjectType definition. BatchPutProfileObject needs an
   * ObjectType, which can be created using PutProfileObjectType.
   *
   * @returns Success
   *
   * @throws {@link Profiles.BatchPutProfileObjectError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchPutProfileObject(
    request: Profiles.BatchPutProfileObjectRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchPutProfileObjectResponse, Profiles.BatchPutProfileObjectError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/profiles/objects/batch-put-profile-object",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesObjectsBatchPutProfileObjectRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchPutProfileObjectResponseSchema },
        errorFactory: Profiles.BatchPutProfileObjectError,
      },
      options,
    );
  }

  /**
   * Create Profile
   *
   * @remarks
   * Creates a standard profile. A standard profile represents the following attributes for a
   * customer profile in a domain.
   *
   * @returns Success
   *
   * @throws {@link Profiles.CreateProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProfile(
    request: Profiles.CreateProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateProfileResponse, Profiles.CreateProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProfileResponseSchema },
        errorFactory: Profiles.CreateProfileError,
      },
      options,
    );
  }

  /**
   * Delete Profile
   *
   * @remarks
   * Deletes the standard customer profile and all data pertaining to the profile.
   *
   * @returns Success
   *
   * @throws {@link Profiles.DeleteProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProfile(
    request: Profiles.DeleteProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteProfileResponse, Profiles.DeleteProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/delete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createProfileResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteProfileResponseSchema },
        errorFactory: Profiles.DeleteProfileError,
      },
      options,
    );
  }

  /**
   * Delete Profile Key
   *
   * @remarks
   * Removes a searchable key from a customer profile.
   *
   * @returns Success
   *
   * @throws {@link Profiles.DeleteProfileKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProfileKey(
    request: Profiles.DeleteProfileKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteProfileKeyResponse, Profiles.DeleteProfileKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/keys/delete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesKeysDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteProfileKeyResponseSchema },
        errorFactory: Profiles.DeleteProfileKeyError,
      },
      options,
    );
  }

  /**
   * Delete Profile Object
   *
   * @remarks
   * Removes an object associated with a profile of a given ProfileObjectType.
   *
   * @returns Success
   *
   * @throws {@link Profiles.DeleteProfileObjectError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProfileObject(
    request: Profiles.DeleteProfileObjectRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteProfileObjectResponse, Profiles.DeleteProfileObjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/objects/delete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesObjectsDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteProfileObjectResponseSchema },
        errorFactory: Profiles.DeleteProfileObjectError,
      },
      options,
    );
  }

  /**
   * List Profile History Records
   *
   * @remarks
   * Returns a list of history records for a specific profile, for a specific domain.
   *
   * @returns Success
   *
   * @throws {@link Profiles.ListProfileHistoryRecordsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProfileHistoryRecords(
    request: Profiles.ListProfileHistoryRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProfileHistoryRecordsResponse, Profiles.ListProfileHistoryRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/history-records"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesHistoryRecordsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listProfileHistoryRecordsResponseSchema },
        errorFactory: Profiles.ListProfileHistoryRecordsError,
      },
      options,
    );
  }

  /**
   * List Profile Objects
   *
   * @remarks
   * Returns a list of objects associated with a profile of a given ProfileObjectType.
   *
   * @returns Success
   *
   * @throws {@link Profiles.ListProfileObjectsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProfileObjects(
    request: Profiles.ListProfileObjectsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProfileObjectsResponse, Profiles.ListProfileObjectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/objects"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesObjectsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listProfileObjectsResponseSchema },
        errorFactory: Profiles.ListProfileObjectsError,
      },
      options,
    );
  }

  /**
   * List Rule Based Matches
   *
   * @remarks
   * Returns a set of MatchIds that belong to the given domain.
   *
   * @returns Success
   *
   * @throws {@link Profiles.ListRuleBasedMatchesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRuleBasedMatches(
    request: Profiles.ListRuleBasedMatchesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRuleBasedMatchesResponse, Profiles.ListRuleBasedMatchesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/ruleBasedMatches"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRuleBasedMatchesResponseSchema },
        errorFactory: Profiles.ListRuleBasedMatchesError,
      },
      options,
    );
  }

  /**
   * Merge Profiles
   *
   * @remarks
   * Runs an AWS Lambda job that does the following: All the profileKeys in the ProfileToBeMerged
   * will be moved to the main profile. All the objects in the ProfileToBeMerged will be moved to
   * the main profile. All the ProfileToBeMerged will be deleted at the end. All the profileKeys in
   * the ProfileIdsToBeMerged will be moved to the main profile. Standard fields are merged as
   * follows: Fields are always "union"-ed if there are no conflicts in standard fields or
   * attributeKeys. When there are conflicting fields: If no SourceProfileIds entry is specified,
   * the main Profile value is always taken. If a SourceProfileIds entry is specified, the specified
   * profileId is always taken, even if it is a NULL value. You can use MergeProfiles together with
   * GetMatches, which returns potentially matching profiles, or use it with the results of another
   * matching system. After profiles have been merged, they cannot be separated (unmerged).
   *
   * @returns Success
   *
   * @throws {@link Profiles.MergeProfilesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mergeProfiles(
    request: Profiles.MergeProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<MergeProfilesResponse, Profiles.MergeProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/objects/merge"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesObjectsMergeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: mergeProfilesResponseSchema },
        errorFactory: Profiles.MergeProfilesError,
      },
      options,
    );
  }

  /**
   * Put Profile Object
   *
   * @remarks
   * Adds additional objects to customer profiles of a given ObjectType. When adding a specific
   * profile object, like a Contact Record, an inferred profile can get created if it is not mapped
   * to an existing profile. The resulting profile will only have a phone number populated in the
   * standard ProfileObject. Any additional Contact Records with the same phone number will be
   * mapped to the same inferred profile. When a ProfileObject is created and if a ProfileObjectType
   * already exists for the ProfileObject, it will provide data to a standard profile depending on
   * the ProfileObjectType definition. PutProfileObject needs an ObjectType, which can be created
   * using PutProfileObjectType.
   *
   * @returns Success
   *
   * @throws {@link Profiles.PutProfileObjectError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putProfileObject(
    request: Profiles.PutProfileObjectRequest,
    options?: RequestOptions,
  ): ApiPromise<PutProfileObjectResponse, Profiles.PutProfileObjectError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/objects"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesObjectsRequestPutProfileObjectSchema)),
        },
      },
      {
        success: { kind: "json", schema: putProfileObjectResponseSchema },
        errorFactory: Profiles.PutProfileObjectError,
      },
      options,
    );
  }

  /**
   * Search Profiles
   *
   * @remarks
   * Searches for profiles within a specific domain using one or more predefined search keys (e.g.,
   * _fullName, _phone, _email, _account, etc.) and/or custom-defined search keys. A search key is a
   * data type pair that consists of a KeyName and Values list. This operation supports searching
   * for profiles with a minimum of 1 key-value(s) pair and up to 5 key-value(s) pairs using either
   * AND or OR logic.
   *
   * @returns Success
   *
   * @throws {@link Profiles.SearchProfilesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchProfiles(
    request: Profiles.SearchProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchProfilesResponse, Profiles.SearchProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles/search"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesSearchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchProfilesResponseSchema },
        errorFactory: Profiles.SearchProfilesError,
      },
      options,
    );
  }

  /**
   * Update Profile
   *
   * @remarks
   * Updates the properties of a profile. The ProfileId is required for updating a customer profile.
   * When calling the UpdateProfile API, specifying an empty string value means that any existing
   * value will be removed. Not specifying a string value means that any value already there will be
   * kept.
   *
   * @returns Success
   *
   * @throws {@link Profiles.UpdateProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateProfile(
    request: Profiles.UpdateProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateProfileResponse, Profiles.UpdateProfileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/profiles"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsProfilesRequestUpdateProfileSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateProfileResponseSchema },
        errorFactory: Profiles.UpdateProfileError,
      },
      options,
    );
  }
}

export namespace Profiles {
  export type AddProfileKeyRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsProfilesKeysRequest;
  };

  export class AddProfileKeyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddProfileKeyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchPutProfileObjectRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsProfilesObjectsBatchPutProfileObjectRequest;
  };

  export class BatchPutProfileObjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchPutProfileObjectError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateProfileRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsProfilesRequest;
  };

  export class CreateProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProfileError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteProfileRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: CreateProfileResponse;
  };

  export class DeleteProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProfileError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteProfileKeyRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsProfilesKeysDeleteRequest;
  };

  export class DeleteProfileKeyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProfileKeyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteProfileObjectRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsProfilesObjectsDeleteRequest;
  };

  export class DeleteProfileObjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProfileObjectError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListProfileHistoryRecordsRequest = {
    /** The unique name of the domain for which to return profile history records. */
    domainName: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    body?: DomainsProfilesHistoryRecordsRequest;
  };

  export class ListProfileHistoryRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfileHistoryRecordsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListProfileObjectsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The pagination token from the previous call to ListProfileObjects. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
    body?: DomainsProfilesObjectsRequest;
  };

  export class ListProfileObjectsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfileObjectsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListRuleBasedMatchesRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The pagination token from the previous ListRuleBasedMatches API call. */
    nextToken?: string;
    /** The maximum number of MatchIds returned per page. */
    maxResults?: number;
  };

  export class ListRuleBasedMatchesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRuleBasedMatchesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type MergeProfilesRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsProfilesObjectsMergeRequest;
  };

  export class MergeProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<MergeProfilesError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type PutProfileObjectRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsProfilesObjectsRequestPutProfileObject;
  };

  export class PutProfileObjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutProfileObjectError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchProfilesRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The pagination token from the previous SearchProfiles API call. */
    nextToken?: string;
    /**
     * The maximum number of objects returned per page. The default is 20 if this parameter is not
     * included in the request.
     */
    maxResults?: number;
    body?: DomainsProfilesSearchRequest;
  };

  export class SearchProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchProfilesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateProfileRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsProfilesRequestUpdateProfile;
  };

  export class UpdateProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProfileError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
