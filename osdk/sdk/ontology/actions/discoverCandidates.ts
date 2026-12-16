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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    complexityScore: {
      displayName: 'ComplexityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
    heuristicId: {
      displayName: 'HeuristicId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCandidate: {
      displayName: 'IsCandidate';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastScannedAt: {
      displayName: 'LastScannedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    refactorStatus: {
      displayName: 'RefactorStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repoId: {
      displayName: 'RepoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repoPath: {
      displayName: 'RepoPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    waveId: {
      displayName: 'WaveId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Run active candidate heuristics against the fleet to identify repositories eligible for refactoring.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly complexityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heuristicId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCandidate: ActionParam.PrimitiveType<'boolean'>;

    readonly lastScannedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly refactorStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly repoId: ActionParam.PrimitiveType<'string'>;

    readonly repoPath: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waveId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run active candidate heuristics against the fleet to identify repositories eligible for refactoring.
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
 * Run active candidate heuristics against the fleet to identify repositories eligible for refactoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [complexityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [heuristicId]
 * @param {ActionParam.PrimitiveType<"boolean">} isCandidate
 * @param {ActionParam.PrimitiveType<"timestamp">} lastScannedAt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [refactorStatus]
 * @param {ActionParam.PrimitiveType<"string">} repoId
 * @param {ActionParam.PrimitiveType<"string">} repoPath
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [waveId]
 */
export interface discoverCandidates extends ActionDefinition<discoverCandidates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'discoverCandidates';
    description: 'Run active candidate heuristics against the fleet to identify repositories eligible for refactoring.';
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
