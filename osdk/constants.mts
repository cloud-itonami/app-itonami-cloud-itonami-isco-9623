export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9623" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-962-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.meterreadingvendingcollectionrouteschedulin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9623" as const;
export const ONTOLOGY_DISPLAY_NAME = "Meter Reading & Vending Collection Route Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 9623 field-service operations covering meter-reading and vending-machine collection route scheduling, crew coordination, and supply logistics under a governor-gated actor" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/meter-reading-vending-collection-route-schedulin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MeterReadingRoute": "routeId",
  "FieldCrewMember": "crewMemberId",
  "VendingMachineUnit": "machineId",
  "MeterReadingRecord": "readingId",
  "SupplyCoordinationOrder": "orderId",
  "GovernorApprovalRecord": "approvalId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-new-route": {
    "objectType": "MeterReadingRoute",
    "primaryKey": "routeId"
  },
  "assign-crew-to-route": {
    "objectType": "FieldCrewMember",
    "primaryKey": "crewMemberId"
  },
  "record-meter-reading": {
    "objectType": "MeterReadingRecord",
    "primaryKey": "readingId"
  },
  "request-supply-restock": {
    "objectType": "SupplyCoordinationOrder",
    "primaryKey": "orderId"
  },
  "submit-governor-approval": {
    "objectType": "GovernorApprovalRecord",
    "primaryKey": "approvalId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorApprovalRecord",
    "primaryKey": "approvalId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
