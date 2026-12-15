import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FleetRepository } from './FleetRepository.js';
import type { WaveOutcome } from './WaveOutcome.js';
import type { MissionObjective } from './MissionObjective.js';
import type { OrchestratorTick } from './OrchestratorTick.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RefactorWave {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'startedAt'
    | 'status'
    | 'tickCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'waveNumber';

  export interface Links {
    readonly candidateRepositories: FleetRepository.ObjectSet;
    readonly drivingMission: $SingleLinkAccessor<MissionObjective>;
    readonly executingTick: $SingleLinkAccessor<OrchestratorTick>;
    readonly outcomes: WaveOutcome.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TickCount'
     */
    readonly tickCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WaveNumber'
     */
    readonly waveNumber: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RefactorWave, RefactorWave.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RefactorWave.Props = keyof RefactorWave.Props,
  > = $Osdk.Instance<RefactorWave, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RefactorWave.Props = keyof RefactorWave.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RefactorWave extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RefactorWave';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RefactorWave.ObjectSet;
    props: RefactorWave.Props;
    linksType: RefactorWave.Links;
    strictProps: RefactorWave.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RefactorWave';
    description: 'A bounded wave of refactoring work advanced per tick by the resident loop orchestrator.';
    displayName: 'Refactor Wave';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      candidateRepositories: $ObjectMetadata.Link<FleetRepository, true>;
      drivingMission: $ObjectMetadata.Link<MissionObjective, false>;
      executingTick: $ObjectMetadata.Link<OrchestratorTick, false>;
      outcomes: $ObjectMetadata.Link<WaveOutcome, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TickCount'
       */
      tickCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WaveNumber'
       */
      waveNumber: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.RefactorWave';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RefactorWave = {
  type: 'object',
  apiName: 'RefactorWave',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RefactorWave',
  },
} satisfies RefactorWave & { internalDoNotUseMetadata: { rid: string } } as RefactorWave;
