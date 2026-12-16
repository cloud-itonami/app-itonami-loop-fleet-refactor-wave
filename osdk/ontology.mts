import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRefactorWave = defineObject({
  apiName: "RefactorWave",
  displayName: "Refactor Wave",
  pluralDisplayName: "Refactor Waves",
  description: "A single bounded wave of refactoring work across the fleet, advanced one tick at a time.",
  primaryKeyPropertyApiName: "waveId",
  titlePropertyApiName: "waveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    waveId: str(),
    waveNumber: int(),
    startedAt: ts(),
    completedAt: ts(),
    isCompleted: bool(),
    candidateCount: int(),
    tickId: str(),
    missionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCandidateHeuristic = defineObject({
  apiName: "CandidateHeuristic",
  displayName: "Candidate Heuristic",
  pluralDisplayName: "Candidate Heuristics",
  description: "A pure predicate rule used to narrow the fleet down to plausible refactor candidates.",
  primaryKeyPropertyApiName: "heuristicId",
  titlePropertyApiName: "heuristicId",
  implementsInterfaces: interfaceMapping,
  properties: {
    heuristicId: str(),
    heuristicName: str(),
    predicateSource: str(),
    isActive: bool(),
    lastEvaluatedAt: ts(),
    matchCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrchestratorTick = defineObject({
  apiName: "OrchestratorTick",
  displayName: "Orchestrator Tick",
  pluralDisplayName: "Orchestrator Ticks",
  description: "A single execution tick of the resident loop- orchestrator, recording one step of wave advancement.",
  primaryKeyPropertyApiName: "tickId",
  titlePropertyApiName: "tickId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tickId: str(),
    tickNumber: int(),
    executedAt: ts(),
    outcomeStatus: str(),
    durationMs: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaveOutcome = defineObject({
  apiName: "WaveOutcome",
  displayName: "Wave Outcome",
  pluralDisplayName: "Wave Outcomes",
  description: "A recorded outcome of a completed refactor wave, including acceptance judgment and ADR reference.",
  primaryKeyPropertyApiName: "outcomeId",
  titlePropertyApiName: "outcomeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    outcomeId: str(),
    adrReference: str(),
    recordedAt: ts(),
    acceptanceVerdict: str(),
    reposRefactored: int(),
    waveId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMissionObjective = defineObject({
  apiName: "MissionObjective",
  displayName: "Mission Objective",
  pluralDisplayName: "Mission Objectives",
  description: "A registered mission objective for the fleet refactor orchestrator, defining scope and intent.",
  primaryKeyPropertyApiName: "missionId",
  titlePropertyApiName: "missionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    missionId: str(),
    missionName: str(),
    registeredAt: ts(),
    targetOrgs: str(),
    isResident: bool(),
    priority: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetRepository = defineObject({
  apiName: "FleetRepository",
  displayName: "Fleet Repository",
  pluralDisplayName: "Fleet Repositorys",
  description: "An individual git repository within the cloud-itonami org tracked by the fleet orchestrator.",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  implementsInterfaces: interfaceMapping,
  properties: {
    repoId: str(),
    repoPath: str(),
    isCandidate: bool(),
    lastScannedAt: ts(),
    refactorStatus: str(),
    complexityScore: dbl(),
    waveId: str(),
    heuristicId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWaveContainsCandidates = defineLink({
  apiName: "waveContainsCandidates",
  one: {
    object: objRefactorWave,
    metadata: {
      apiName: "candidateRepositories",
      displayName: "candidateRepositories",
      pluralDisplayName: "candidateRepositories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetRepository,
    metadata: {
      apiName: "containingWave",
      displayName: "containingWave",
      pluralDisplayName: "containingWave",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "waveId",
});

export const linkTickAdvancesWave = defineLink({
  apiName: "tickAdvancesWave",
  one: {
    object: objOrchestratorTick,
    metadata: {
      apiName: "advancesWave",
      displayName: "advancesWave",
      pluralDisplayName: "advancesWave",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefactorWave,
    metadata: {
      apiName: "ticks",
      displayName: "ticks",
      pluralDisplayName: "ticks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tickId",
});

export const linkWaveProducesOutcome = defineLink({
  apiName: "waveProducesOutcome",
  one: {
    object: objRefactorWave,
    metadata: {
      apiName: "outcomes",
      displayName: "outcomes",
      pluralDisplayName: "outcomes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaveOutcome,
    metadata: {
      apiName: "producingWave",
      displayName: "producingWave",
      pluralDisplayName: "producingWave",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "waveId",
});

export const linkHeuristicIdentifiesCandidate = defineLink({
  apiName: "heuristicIdentifiesCandidate",
  one: {
    object: objCandidateHeuristic,
    metadata: {
      apiName: "identifiedRepositories",
      displayName: "identifiedRepositories",
      pluralDisplayName: "identifiedRepositories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetRepository,
    metadata: {
      apiName: "identifyingHeuristic",
      displayName: "identifyingHeuristic",
      pluralDisplayName: "identifyingHeuristic",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "heuristicId",
});

export const linkMissionGovernsWave = defineLink({
  apiName: "missionGovernsWave",
  one: {
    object: objMissionObjective,
    metadata: {
      apiName: "governedWaves",
      displayName: "governedWaves",
      pluralDisplayName: "governedWaves",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefactorWave,
    metadata: {
      apiName: "governingMission",
      displayName: "governingMission",
      pluralDisplayName: "governingMission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "missionId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "loopFleetRefactorWaveToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "loopFleetRefactorWaveGovernedRecords",
      displayName: "loopFleetRefactorWaveGovernedRecords",
      pluralDisplayName: "loopFleetRefactorWaveGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefactorWave,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "loopFleetRefactorWaveToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "loopFleetRefactorWaveDomainItems",
      displayName: "loopFleetRefactorWaveDomainItems",
      pluralDisplayName: "loopFleetRefactorWaveDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefactorWave,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterMission = defineCreateObjectAction({
  objectType: objMissionObjective,
  apiName: "register-mission",
  displayName: "Register Mission",
  description: "Register a new mission objective for the fleet refactor orchestrator, specifying target orgs and execution mode.",
  status: "active",
  parameterConfiguration: {
    missionId: reqStr(),
    missionName: reqStr(),
    registeredAt: reqTs(),
    targetOrgs: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDiscoverCandidates = defineCreateObjectAction({
  objectType: objFleetRepository,
  apiName: "discover-candidates",
  displayName: "Discover Candidates",
  description: "Run active candidate heuristics against the fleet to identify repositories eligible for refactoring.",
  status: "active",
  parameterConfiguration: {
    repoId: reqStr(),
    repoPath: reqStr(),
    isCandidate: reqBool(),
    lastScannedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceWave = defineCreateObjectAction({
  objectType: objRefactorWave,
  apiName: "advance-wave",
  displayName: "Advance Wave",
  description: "Advance the current refactor wave to the next tick, processing the next batch of candidate repositories.",
  status: "active",
  parameterConfiguration: {
    waveId: reqStr(),
    waveNumber: reqInt(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteOrchestratorTick = defineCreateObjectAction({
  objectType: objOrchestratorTick,
  apiName: "execute-orchestrator-tick",
  displayName: "Execute Orchestrator Tick",
  description: "Record and execute a single orchestrator tick, capturing timing, outcome status, and egress posture.",
  status: "active",
  parameterConfiguration: {
    tickId: reqStr(),
    tickNumber: reqInt(),
    executedAt: reqTs(),
    outcomeStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordWaveOutcome = defineCreateObjectAction({
  objectType: objWaveOutcome,
  apiName: "record-wave-outcome",
  displayName: "Record Wave Outcome",
  description: "Record the final outcome of a completed wave, including acceptance verdict and ADR reference.",
  status: "active",
  parameterConfiguration: {
    outcomeId: reqStr(),
    adrReference: reqStr(),
    recordedAt: reqTs(),
    acceptanceVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
