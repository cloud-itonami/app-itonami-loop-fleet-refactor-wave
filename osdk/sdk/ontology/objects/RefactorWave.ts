import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FleetRepository } from './FleetRepository.js';
import type { OrchestratorTick } from './OrchestratorTick.js';
import type { WaveOutcome } from './WaveOutcome.js';
import type { MissionObjective } from './MissionObjective.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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
    | 'candidateCount'
    | 'canonicalTargetId'
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompleted'
    | 'missionId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'startedAt'
    | 'tickId'
    | 'updatedAt'
    | 'validationDigest'
    | 'waveId'
    | 'waveNumber';

  export interface Links {
    readonly candidateRepositories: FleetRepository.ObjectSet;
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly governingMission: $SingleLinkAccessor<MissionObjective>;
    readonly outcomes: WaveOutcome.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly ticks: $SingleLinkAccessor<OrchestratorTick>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CandidateCount'
     */
    readonly candidateCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MissionId'
     */
    readonly missionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TickId'
     */
    readonly tickId: $PropType['string'] | undefined;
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
     *   display name: 'WaveId'
     */
    readonly waveId: $PropType['string'];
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
  primaryKeyApiName: 'waveId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RefactorWave.ObjectSet;
    props: RefactorWave.Props;
    linksType: RefactorWave.Links;
    strictProps: RefactorWave.StrictProps;
    requiredProps: 'waveId';
    apiName: 'RefactorWave';
    description: 'A single bounded wave of refactoring work across the fleet, advanced one tick at a time.';
    displayName: 'Refactor Wave';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      candidateRepositories: $ObjectMetadata.Link<FleetRepository, true>;
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      governingMission: $ObjectMetadata.Link<MissionObjective, false>;
      outcomes: $ObjectMetadata.Link<WaveOutcome, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      ticks: $ObjectMetadata.Link<OrchestratorTick, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'waveId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CandidateCount'
       */
      candidateCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MissionId'
       */
      missionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TickId'
       */
      tickId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WaveId'
       */
      waveId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WaveNumber'
       */
      waveNumber: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.RefactorWave';
    status: 'ACTIVE';
    titleProperty: 'waveId';
    type: 'object';
    visibility: undefined;
  };
}

export const RefactorWave = {
  type: 'object',
  apiName: 'RefactorWave',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'waveId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RefactorWave',
  },
} satisfies RefactorWave & { internalDoNotUseMetadata: { rid: string } } as RefactorWave;
