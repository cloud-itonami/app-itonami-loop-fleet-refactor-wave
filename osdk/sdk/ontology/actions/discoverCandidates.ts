import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace discoverCandidates {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSuperprojectMember: {
      displayName: 'IsSuperprojectMember';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    languageHint: {
      displayName: 'LanguageHint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastScannedAt: {
      displayName: 'LastScannedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orgPath: {
      displayName: 'OrgPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repoSlug: {
      displayName: 'RepoSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs candidate-discovery heuristics against the fleet to narrow the repository set to plausible refactoring targets.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuperprojectMember?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly languageHint: ActionParam.PrimitiveType<'string'>;

    readonly lastScannedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orgPath: ActionParam.PrimitiveType<'string'>;

    readonly repoSlug: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs candidate-discovery heuristics against the fleet to narrow the repository set to plausible refactoring targets.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: discoverCandidates.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<discoverCandidates.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs candidate-discovery heuristics against the fleet to narrow the repository set to plausible refactoring targets.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuperprojectMember]
 * @param {ActionParam.PrimitiveType<"string">} languageHint
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastScannedAt]
 * @param {ActionParam.PrimitiveType<"string">} orgPath
 * @param {ActionParam.PrimitiveType<"string">} repoSlug
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface discoverCandidates extends ActionDefinition<discoverCandidates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'discoverCandidates';
    description: 'Runs candidate-discovery heuristics against the fleet to narrow the repository set to plausible refactoring targets.';
    displayName: 'Discover Candidates';
    modifiedEntities: {
      FleetRepository: {
        created: true;
        modified: false;
      };
    };
    parameters: discoverCandidates.ParamsDefinition;
    rid: 'ri.action.discover-candidates';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'discover-candidates';

    signatures: discoverCandidates.Signatures;
  };
  apiName: 'discoverCandidates';
  type: 'action';
  unsanitizedApiName: 'discover-candidates';
  osdkMetadata: typeof $osdkMetadata;
}

export const discoverCandidates: discoverCandidates = {
  apiName: 'discoverCandidates',
  type: 'action',
  unsanitizedApiName: 'discover-candidates',
  osdkMetadata: $osdkMetadata,
};
