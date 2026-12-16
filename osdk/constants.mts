export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-fleet-refactor-wave" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-fleet-refactor-wa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.loopfleetrefactorwave" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopFleetRefactorWave" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fleet Refactor Wave Orchestrator" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the continuous orchestrator that advances bounded waves of refactoring across 100+ independent git repositories under orgs/cloud-itonami/." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "loopFleetRefactorWaveToRepositoryAnchor",
    "fromObject": "RefactorWave",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "loopFleetRefactorWaveToCanonicalParent",
    "fromObject": "RefactorWave",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/loop-fleet-refactor-wave-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RefactorWave": "waveId",
  "CandidateHeuristic": "heuristicId",
  "OrchestratorTick": "tickId",
  "WaveOutcome": "outcomeId",
  "MissionObjective": "missionId",
  "FleetRepository": "repoId"
} as const;
export const ACTION_BINDINGS = {
  "register-mission": {
    "objectType": "MissionObjective",
    "primaryKey": "missionId"
  },
  "discover-candidates": {
    "objectType": "FleetRepository",
    "primaryKey": "repoId"
  },
  "advance-wave": {
    "objectType": "RefactorWave",
    "primaryKey": "waveId"
  },
  "execute-orchestrator-tick": {
    "objectType": "OrchestratorTick",
    "primaryKey": "tickId"
  },
  "record-wave-outcome": {
    "objectType": "WaveOutcome",
    "primaryKey": "outcomeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
