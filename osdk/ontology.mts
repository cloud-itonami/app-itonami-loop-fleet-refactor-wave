import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-loop-fleet-refactor-wave under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFleetRepository = defineObject({
  apiName: "FleetRepository",
  displayName: "Fleet Repository",
  pluralDisplayName: "Fleet Repositorys",
  description: "An independent git repository under orgs/cloud-itonami/ that is a candidate for refactoring waves.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoSlug: str(),
    orgPath: str(),
    languageHint: str(),
    isSuperprojectMember: bool(),
    lastScannedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefactorWave = defineObject({
  apiName: "RefactorWave",
  displayName: "Refactor Wave",
  pluralDisplayName: "Refactor Waves",
  description: "A bounded wave of refactoring work advanced per tick by the resident loop orchestrator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveNumber: int(),
    tickCount: int(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCandidateHeuristic = defineObject({
  apiName: "CandidateHeuristic",
  displayName: "Candidate-Discovery Heuristic",
  pluralDisplayName: "Candidate-Discovery Heuristics",
  description: "A pure, portable .cljc predicate used to narrow the fleet down to plausible refactoring candidates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    heuristicName: str(),
    sourceNamespace: str(),
    isPurePredicate: bool(),
    matchCount: int(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaveOutcome = defineObject({
  apiName: "WaveOutcome",
  displayName: "Wave Outcome Record",
  pluralDisplayName: "Wave Outcome Records",
  description: "A record of what happened during a wave, logged in the superproject ADR and tick/loop ledgers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adrReference: str(),
    ledgerPath: str(),
    repositoriesTouched: int(),
    testsPassed: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMissionObjective = defineObject({
  apiName: "MissionObjective",
  displayName: "Mission Objective",
  pluralDisplayName: "Mission Objectives",
  description: "A named mission (e.g. Mission A or Mission B) that defines the refactoring goal for a wave.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionLabel: str(),
    objectiveDescription: str(),
    sourceFile: str(),
    isActive: bool(),
    createdByTick: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrchestratorTick = defineObject({
  apiName: "OrchestratorTick",
  displayName: "Orchestrator Tick",
  pluralDisplayName: "Orchestrator Ticks",
  description: "A single execution tick of the resident loop orchestrator that advances one bounded wave.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tickNumber: int(),
    executedAt: ts(),
    durationMs: dbl(),
    producedOutcome: bool(),
    residentRole: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWaveContainsCandidate = defineLink({
  apiName: "waveContainsCandidate",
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
  manyForeignKeyProperty: "entityId",
});

export const linkHeuristicEvaluatesRepository = defineLink({
  apiName: "heuristicEvaluatesRepository",
  one: {
    object: objCandidateHeuristic,
    metadata: {
      apiName: "matchedRepositories",
      displayName: "matchedRepositories",
      pluralDisplayName: "matchedRepositories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetRepository,
    metadata: {
      apiName: "evaluatingHeuristic",
      displayName: "evaluatingHeuristic",
      pluralDisplayName: "evaluatingHeuristic",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWaveProducedOutcome = defineLink({
  apiName: "waveProducedOutcome",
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
  manyForeignKeyProperty: "entityId",
});

export const linkMissionDrivesWave = defineLink({
  apiName: "missionDrivesWave",
  one: {
    object: objMissionObjective,
    metadata: {
      apiName: "drivenWaves",
      displayName: "drivenWaves",
      pluralDisplayName: "drivenWaves",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefactorWave,
    metadata: {
      apiName: "drivingMission",
      displayName: "drivingMission",
      pluralDisplayName: "drivingMission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTickExecutedWave = defineLink({
  apiName: "tickExecutedWave",
  one: {
    object: objOrchestratorTick,
    metadata: {
      apiName: "executedWaves",
      displayName: "executedWaves",
      pluralDisplayName: "executedWaves",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefactorWave,
    metadata: {
      apiName: "executingTick",
      displayName: "executingTick",
      pluralDisplayName: "executingTick",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDiscoverCandidates = defineCreateObjectAction({
  objectType: objFleetRepository,
  apiName: "discover-candidates",
  displayName: "Discover Candidates",
  description: "Runs candidate-discovery heuristics against the fleet to narrow the repository set to plausible refactoring targets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repoSlug: reqStr(),
    orgPath: reqStr(),
    languageHint: reqStr(),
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
  description: "Advances the current wave by one tick, applying the active mission's refactoring steps to candidate repositories.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveNumber: reqInt(),
    tickCount: reqInt(),
    status: reqStr(),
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
  description: "Logs the outcome of a completed wave into the superproject ADR and the local tick/loop ledgers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adrReference: reqStr(),
    ledgerPath: reqStr(),
    repositoriesTouched: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMission = defineCreateObjectAction({
  objectType: objMissionObjective,
  apiName: "register-mission",
  displayName: "Register Mission",
  description: "Registers a new mission objective (e.g. Mission A or Mission B) into the active wave sequence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionLabel: reqStr(),
    objectiveDescription: reqStr(),
    sourceFile: reqStr(),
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
  description: "Executes a single resident-loop tick, advancing one bounded wave of refactoring across the fleet.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tickNumber: reqInt(),
    executedAt: reqTs(),
    durationMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
