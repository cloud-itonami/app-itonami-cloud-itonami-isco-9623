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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9623 under ADR-2608130100 and ADR-0093.",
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

export const objMeterReadingRoute = defineObject({
  apiName: "MeterReadingRoute",
  displayName: "Meter Reading Route",
  pluralDisplayName: "Meter Reading Routes",
  description: "A scheduled route for meter-reading and vending-machine collection visits, managed by the MeterReadingActor state graph.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeCode: str(),
    scheduledDate: ts(),
    estimatedDurationMinutes: int(),
    totalStops: int(),
    isActive: bool(),
    approvalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldCrewMember = defineObject({
  apiName: "FieldCrewMember",
  displayName: "Field Crew Member",
  pluralDisplayName: "Field Crew Members",
  description: "An individual crew member assigned to meter-reading or vending-machine collection routes, tracked under the governor's identity and audit ledger.",
  primaryKeyPropertyApiName: "crewMemberId",
  titlePropertyApiName: "crewMemberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewMemberId: str(),
    crewName: str(),
    crewRole: str(),
    certificationLevel: int(),
    lastActiveDate: ts(),
    isAvailable: bool(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendingMachineUnit = defineObject({
  apiName: "VendingMachineUnit",
  displayName: "Vending Machine Unit",
  pluralDisplayName: "Vending Machine Units",
  description: "A physical vending machine unit tracked for collection scheduling, cash-handling integrity, and supply coordination.",
  primaryKeyPropertyApiName: "machineId",
  titlePropertyApiName: "machineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    machineId: str(),
    machineLocation: str(),
    lastCollectionDate: ts(),
    collectedAmount: dbl(),
    needsRestock: bool(),
    machineStatus: str(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeterReadingRecord = defineObject({
  apiName: "MeterReadingRecord",
  displayName: "Meter Reading Record",
  pluralDisplayName: "Meter Reading Records",
  description: "An individual meter reading captured by field crew, stored in the MeterReadingStore with audit-ledger traceability.",
  primaryKeyPropertyApiName: "readingId",
  titlePropertyApiName: "readingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    readingId: str(),
    meterId: str(),
    readingValue: dbl(),
    readingTimestamp: ts(),
    isVerified: bool(),
    readingMethod: str(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyCoordinationOrder = defineObject({
  apiName: "SupplyCoordinationOrder",
  displayName: "Supply Coordination Order",
  pluralDisplayName: "Supply Coordination Orders",
  description: "A logistics order for restocking vending machines or equipment supplies, coordinated through the route scheduling pipeline.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    orderType: str(),
    requestedDate: ts(),
    fulfilledDate: ts(),
    quantity: int(),
    isFulfilled: bool(),
    machineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApprovalRecord = defineObject({
  apiName: "GovernorApprovalRecord",
  displayName: "Governor Approval Record",
  pluralDisplayName: "Governor Approval Records",
  description: "An approval or escalation record produced by the MeterReadingGovernor during the :govern -> :decide -> :commit pipeline stage.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    decisionOutcome: str(),
    governorTimestamp: ts(),
    escalationLevel: int(),
    auditTrailHash: str(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRouteAssignedCrew = defineLink({
  apiName: "routeAssignedCrew",
  one: {
    object: objMeterReadingRoute,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldCrewMember,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkRouteCoversVendingUnit = defineLink({
  apiName: "routeCoversVendingUnit",
  one: {
    object: objMeterReadingRoute,
    metadata: {
      apiName: "vendingUnits",
      displayName: "vendingUnits",
      pluralDisplayName: "vendingUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVendingMachineUnit,
    metadata: {
      apiName: "coveredByRoutes",
      displayName: "coveredByRoutes",
      pluralDisplayName: "coveredByRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkRouteContainsReading = defineLink({
  apiName: "routeContainsReading",
  one: {
    object: objMeterReadingRoute,
    metadata: {
      apiName: "readingRecords",
      displayName: "readingRecords",
      pluralDisplayName: "readingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeterReadingRecord,
    metadata: {
      apiName: "parentRoute",
      displayName: "parentRoute",
      pluralDisplayName: "parentRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkVendingUnitRequiresOrder = defineLink({
  apiName: "vendingUnitRequiresOrder",
  one: {
    object: objVendingMachineUnit,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyCoordinationOrder,
    metadata: {
      apiName: "requiredByUnit",
      displayName: "requiredByUnit",
      pluralDisplayName: "requiredByUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "machineId",
});

export const linkGovernorApprovesRoute = defineLink({
  apiName: "governorApprovesRoute",
  one: {
    object: objGovernorApprovalRecord,
    metadata: {
      apiName: "approvedRoutes",
      displayName: "approvedRoutes",
      pluralDisplayName: "approvedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeterReadingRoute,
    metadata: {
      apiName: "approvalRecord",
      displayName: "approvalRecord",
      pluralDisplayName: "approvalRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "approvalId",
});

export const actionScheduleNewRoute = defineCreateObjectAction({
  objectType: objMeterReadingRoute,
  apiName: "schedule-new-route",
  displayName: "Schedule New Route",
  description: "Creates a new meter-reading or vending-collection route with assigned stops, crew, and scheduling parameters.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeCode: reqStr(),
    scheduledDate: reqTs(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToRoute = defineCreateObjectAction({
  objectType: objFieldCrewMember,
  apiName: "assign-crew-to-route",
  displayName: "Assign Crew to Route",
  description: "Assigns a field crew member to a specific route, updating availability and role assignments.",
  status: "active",
  parameterConfiguration: {
    crewMemberId: reqStr(),
    crewName: reqStr(),
    crewRole: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMeterReading = defineCreateObjectAction({
  objectType: objMeterReadingRecord,
  apiName: "record-meter-reading",
  displayName: "Record Meter Reading",
  description: "Captures a new meter reading value with timestamp and method, submitting it to the advisor for verification.",
  status: "active",
  parameterConfiguration: {
    readingId: reqStr(),
    meterId: reqStr(),
    readingValue: reqDbl(),
    readingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestSupplyRestock = defineCreateObjectAction({
  objectType: objSupplyCoordinationOrder,
  apiName: "request-supply-restock",
  displayName: "Request Supply Restock",
  description: "Initiates a supply coordination order for vending machine restocking or equipment replenishment.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderType: reqStr(),
    requestedDate: reqTs(),
    fulfilledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorApproval = defineCreateObjectAction({
  objectType: objGovernorApprovalRecord,
  apiName: "submit-governor-approval",
  displayName: "Submit Governor Approval",
  description: "Submits a route or reading record to the MeterReadingGovernor for the :govern -> :decide -> :commit pipeline stage.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    decisionOutcome: reqStr(),
    governorTimestamp: reqTs(),
    escalationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorApprovalRecord,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Escalates a governor decision from :request-approval to human review when the escalation threshold is exceeded.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    decisionOutcome: reqStr(),
    governorTimestamp: reqTs(),
    escalationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
