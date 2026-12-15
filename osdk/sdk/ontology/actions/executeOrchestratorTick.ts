import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeOrchestratorTick {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMs: {
      displayName: 'DurationMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    producedOutcome: {
      displayName: 'ProducedOutcome';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    residentRole: {
      displayName: 'ResidentRole';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tickNumber: {
      displayName: 'TickNumber';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Executes a single resident-loop tick, advancing one bounded wave of refactoring across the fleet.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMs: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly producedOutcome?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly residentRole?: ActionParam.PrimitiveType<'string'> | null;

    readonly tickNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a single resident-loop tick, advancing one bounded wave of refactoring across the fleet.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeOrchestratorTick.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeOrchestratorTick.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a single resident-loop tick, advancing one bounded wave of refactoring across the fleet.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} durationMs
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} executedAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [producedOutcome]
 * @param {ActionParam.PrimitiveType<"string">} [residentRole]
 * @param {ActionParam.PrimitiveType<"integer">} tickNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeOrchestratorTick extends ActionDefinition<executeOrchestratorTick.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeOrchestratorTick';
    description: 'Executes a single resident-loop tick, advancing one bounded wave of refactoring across the fleet.';
    displayName: 'Execute Orchestrator Tick';
    modifiedEntities: {
      OrchestratorTick: {
        created: true;
        modified: false;
      };
    };
    parameters: executeOrchestratorTick.ParamsDefinition;
    rid: 'ri.action.execute-orchestrator-tick';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-orchestrator-tick';

    signatures: executeOrchestratorTick.Signatures;
  };
  apiName: 'executeOrchestratorTick';
  type: 'action';
  unsanitizedApiName: 'execute-orchestrator-tick';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeOrchestratorTick: executeOrchestratorTick = {
  apiName: 'executeOrchestratorTick',
  type: 'action',
  unsanitizedApiName: 'execute-orchestrator-tick',
  osdkMetadata: $osdkMetadata,
};
