<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-loop-fleet-refactor-wave — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-fleet-refactor-wa-v1`
- **Display Name**: Fleet Refactor Wave Orchestrator
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `loopFleetRefactorWaveToRepositoryAnchor` -> `gov.RepositoryAnchor`, `loopFleetRefactorWaveToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RefactorWave` (PK: `waveId`) — A single bounded wave of refactoring work across the fleet, advanced one tick at a time.
- `CandidateHeuristic` (PK: `heuristicId`) — A pure predicate rule used to narrow the fleet down to plausible refactor candidates.
- `OrchestratorTick` (PK: `tickId`) — A single execution tick of the resident loop- orchestrator, recording one step of wave advancement.
- `WaveOutcome` (PK: `outcomeId`) — A recorded outcome of a completed refactor wave, including acceptance judgment and ADR reference.
- `MissionObjective` (PK: `missionId`) — A registered mission objective for the fleet refactor orchestrator, defining scope and intent.
- `FleetRepository` (PK: `repoId`) — An individual git repository within the cloud-itonami org tracked by the fleet orchestrator.
