export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7222" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-722-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toolmakerworkshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7222" as const;
export const ONTOLOGY_DISPLAY_NAME = "Toolmaking Workshop Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 7222 toolmaking workshop scheduling, crew management, and supply-chain coordination with physics-informed audit trails." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/toolmaker-workshop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ToolmakerCrew": "entityId",
  "WorkshopTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "PhysicsMeasurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-crew": {
    "objectType": "ToolmakerCrew",
    "primaryKey": "entityId"
  },
  "assign-task-to-crew": {
    "objectType": "WorkshopTask",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "log-physics-measurement": {
    "objectType": "PhysicsMeasurement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
