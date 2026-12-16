import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RefactorWave } from './RefactorWave.js';
import type { CandidateHeuristic } from './CandidateHeuristic.js';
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

export namespace FleetRepository {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'complexityScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'heuristicId'
    | 'isCandidate'
    | 'lastScannedAt'
    | 'ontologyVerificationState'
    | 'refactorStatus'
    | 'repoId'
    | 'repoPath'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'waveId';

  export interface Links {
    readonly containingWave: $SingleLinkAccessor<RefactorWave>;
    readonly identifyingHeuristic: $SingleLinkAccessor<CandidateHeuristic>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplexityScore'
     */
    readonly complexityScore: $PropType['double'] | undefined;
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
     *   display name: 'HeuristicId'
     */
    readonly heuristicId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCandidate'
     */
    readonly isCandidate: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastScannedAt'
     */
    readonly lastScannedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefactorStatus'
     */
    readonly refactorStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepoId'
     */
    readonly repoId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RepoPath'
     */
    readonly repoPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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
    readonly waveId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FleetRepository, FleetRepository.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FleetRepository.Props = keyof FleetRepository.Props,
  > = $Osdk.Instance<FleetRepository, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FleetRepository.Props = keyof FleetRepository.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FleetRepository extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FleetRepository';
  primaryKeyApiName: 'repoId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FleetRepository.ObjectSet;
    props: FleetRepository.Props;
    linksType: FleetRepository.Links;
    strictProps: FleetRepository.StrictProps;
    requiredProps: 'repoId';
    apiName: 'FleetRepository';
    description: 'An individual git repository within the cloud-itonami org tracked by the fleet orchestrator.';
    displayName: 'Fleet Repository';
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
      containingWave: $ObjectMetadata.Link<RefactorWave, false>;
      identifyingHeuristic: $ObjectMetadata.Link<CandidateHeuristic, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'repoId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplexityScore'
       */
      complexityScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'HeuristicId'
       */
      heuristicId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCandidate'
       */
      isCandidate: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastScannedAt'
       */
      lastScannedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefactorStatus'
       */
      refactorStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepoId'
       */
      repoId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepoPath'
       */
      repoPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
      waveId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FleetRepository';
    status: 'ACTIVE';
    titleProperty: 'repoId';
    type: 'object';
    visibility: undefined;
  };
}

export const FleetRepository = {
  type: 'object',
  apiName: 'FleetRepository',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'repoId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FleetRepository',
  },
} satisfies FleetRepository & { internalDoNotUseMetadata: { rid: string } } as FleetRepository;
