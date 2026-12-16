import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordWaveOutcome {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptanceVerdict: {
      displayName: 'AcceptanceVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adrReference: {
      displayName: 'AdrReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outcomeId: {
      displayName: 'OutcomeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reposRefactored: {
      displayName: 'ReposRefactored';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Record the final outcome of a completed wave, including acceptance verdict and ADR reference.
   */
  export interface Params {
    readonly acceptanceVerdict: ActionParam.PrimitiveType<'string'>;

    readonly adrReference: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outcomeId: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reposRefactored?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waveId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the final outcome of a completed wave, including acceptance verdict and ADR reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordWaveOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordWaveOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the final outcome of a completed wave, including acceptance verdict and ADR reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} acceptanceVerdict
 * @param {ActionParam.PrimitiveType<"string">} adrReference
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} outcomeId
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [reposRefactored]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [waveId]
 */
export interface recordWaveOutcome extends ActionDefinition<recordWaveOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWaveOutcome';
    description: 'Record the final outcome of a completed wave, including acceptance verdict and ADR reference.';
    displayName: 'Record Wave Outcome';
    modifiedEntities: {
      WaveOutcome: {
        created: true;
        modified: false;
      };
    };
    parameters: recordWaveOutcome.ParamsDefinition;
    rid: 'ri.action.record-wave-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-wave-outcome';

    signatures: recordWaveOutcome.Signatures;
  };
  apiName: 'recordWaveOutcome';
  type: 'action';
  unsanitizedApiName: 'record-wave-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordWaveOutcome: recordWaveOutcome = {
  apiName: 'recordWaveOutcome',
  type: 'action',
  unsanitizedApiName: 'record-wave-outcome',
  osdkMetadata: $osdkMetadata,
};
