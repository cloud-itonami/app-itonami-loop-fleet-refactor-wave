export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-fleet-refactor-wave" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-fleet-refactor-wa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.loopfleetrefactorwave" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopFleetRefactorWave" as const;
export const ONTOLOGY_DISPLAY_NAME = "Loop Fleet Refactor Wave" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the resident loop orchestrator that discovers and advances bounded waves of refactoring across the cloud-itonami fleet of 100+ repositories." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/loop-fleet-refactor-wave-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FleetRepository": "entityId",
  "RefactorWave": "entityId",
  "CandidateHeuristic": "entityId",
  "WaveOutcome": "entityId",
  "MissionObjective": "entityId",
  "OrchestratorTick": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "discover-candidates": {
    "objectType": "FleetRepository",
    "primaryKey": "entityId"
  },
  "advance-wave": {
    "objectType": "RefactorWave",
    "primaryKey": "entityId"
  },
  "record-wave-outcome": {
    "objectType": "WaveOutcome",
    "primaryKey": "entityId"
  },
  "register-mission": {
    "objectType": "MissionObjective",
    "primaryKey": "entityId"
  },
  "execute-orchestrator-tick": {
    "objectType": "OrchestratorTick",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
