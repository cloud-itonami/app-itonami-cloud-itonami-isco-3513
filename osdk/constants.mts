export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3513" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-351-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitynetworkoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3513" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Network Operations" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 3513 ontology for governed network topology management with connectivity-preservation invariants, covering nodes, links, operations, phases, and the advisory-to-governance decision pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-network-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NetworkNode": "nodeId",
  "NetworkLink": "linkId",
  "NetworkOperation": "operationId",
  "GovernancePhase": "phaseId",
  "AuditLedgerEntry": "entryId",
  "PhysicsSimulationRun": "simulationId"
} as const;
export const ACTION_BINDINGS = {
  "register-network-node": {
    "objectType": "NetworkNode",
    "primaryKey": "nodeId"
  },
  "propose-link-change": {
    "objectType": "NetworkOperation",
    "primaryKey": "operationId"
  },
  "govern-operation-decision": {
    "objectType": "NetworkOperation",
    "primaryKey": "operationId"
  },
  "commit-approved-operation": {
    "objectType": "NetworkOperation",
    "primaryKey": "operationId"
  },
  "run-physics-simulation": {
    "objectType": "PhysicsSimulationRun",
    "primaryKey": "simulationId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
