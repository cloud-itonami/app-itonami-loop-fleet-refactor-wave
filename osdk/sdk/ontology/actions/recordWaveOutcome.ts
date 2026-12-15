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
    adrReference: {
      displayName: 'AdrReference';
      multiplicity: false;
      nullable: false;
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
    ledgerPath: {
      displayName: 'LedgerPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoriesTouched: {
      displayName: 'RepositoriesTouched';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    testsPassed: {
      displayName: 'TestsPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Logs the outcome of a completed wave into the superproject ADR and the local tick/loop ledgers.
   */
  export interface Params {
    readonly adrReference: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerPath: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoriesTouched: ActionParam.PrimitiveType<'integer'>;

    readonly testsPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the outcome of a completed wave into the superproject ADR and the local tick/loop ledgers.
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
 * Logs the outcome of a completed wave into the superproject ADR and the local tick/loop ledgers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adrReference
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ledgerPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"integer">} repositoriesTouched
 * @param {ActionParam.PrimitiveType<"boolean">} [testsPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordWaveOutcome extends ActionDefinition<recordWaveOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWaveOutcome';
    description: 'Logs the outcome of a completed wave into the superproject ADR and the local tick/loop ledgers.';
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
