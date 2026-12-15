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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3513 under ADR-2608130100 and ADR-0093.",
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

export const objNetworkNode = defineObject({
  apiName: "NetworkNode",
  displayName: "Network Node",
  pluralDisplayName: "Network Nodes",
  description: "A registered network node (router, switch, server, or endpoint) within the community network topology.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    hostname: str(),
    ipAddress: str(),
    nodeType: str(),
    isReachable: bool(),
    lastSeen: ts(),
    bandwidthMbps: dbl(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkLink = defineObject({
  apiName: "NetworkLink",
  displayName: "Network Link",
  pluralDisplayName: "Network Links",
  description: "A directed or bidirectional connection between two network nodes, forming the edges of the topology graph.",
  primaryKeyPropertyApiName: "linkId",
  titlePropertyApiName: "linkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    linkId: str(),
    sourceNodeId: str(),
    targetNodeId: str(),
    linkStatus: str(),
    isPlanned: bool(),
    linkCapacityMbps: dbl(),
    lastModified: ts(),
    nodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkOperation = defineObject({
  apiName: "NetworkOperation",
  displayName: "Network Operation",
  pluralDisplayName: "Network Operations",
  description: "A proposed or in-flight change to the network topology, such as adding, removing, or re-routing a link.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    requestedBy: str(),
    requestedAt: ts(),
    governanceDecision: str(),
    connectivityPreserved: bool(),
    riskScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePhase = defineObject({
  apiName: "GovernancePhase",
  displayName: "Governance Phase",
  pluralDisplayName: "Governance Phases",
  description: "A stage in the langgraph StateGraph pipeline: intake, advise, govern, decide, commit, or hold.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isHumanApprovalRequired: bool(),
    phaseOutcome: str(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the audit ledger capturing state transitions and governance decisions.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actorIdentity: str(),
    actionTimestamp: ts(),
    actionType: str(),
    relatedOperationId: str(),
    evidenceHash: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsSimulationRun = defineObject({
  apiName: "PhysicsSimulationRun",
  displayName: "Physics Simulation Run",
  pluralDisplayName: "Physics Simulation Runs",
  description: "A simulated execution of the network topology under a proposed operation, used to validate connectivity preservation before real-world application.",
  primaryKeyPropertyApiName: "simulationId",
  titlePropertyApiName: "simulationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    simulationId: str(),
    scenarioIndex: int(),
    isRefusal: bool(),
    reachabilityScore: dbl(),
    simulatedAt: ts(),
    totalAssertions: int(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNodeHasLinks = defineLink({
  apiName: "nodeHasLinks",
  one: {
    object: objNetworkNode,
    metadata: {
      apiName: "outgoingLinks",
      displayName: "outgoingLinks",
      pluralDisplayName: "outgoingLinks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkLink,
    metadata: {
      apiName: "connectedNodes",
      displayName: "connectedNodes",
      pluralDisplayName: "connectedNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkOperationAffectsNode = defineLink({
  apiName: "operationAffectsNode",
  one: {
    object: objNetworkOperation,
    metadata: {
      apiName: "affectedNodes",
      displayName: "affectedNodes",
      pluralDisplayName: "affectedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkNode,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationTraversesPhase = defineLink({
  apiName: "operationTraversesPhase",
  one: {
    object: objNetworkOperation,
    metadata: {
      apiName: "phaseHistory",
      displayName: "phaseHistory",
      pluralDisplayName: "phaseHistory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernancePhase,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkPhaseProducesLedgerEntry = defineLink({
  apiName: "phaseProducesLedgerEntry",
  one: {
    object: objGovernancePhase,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkOperationValidatedBySimulation = defineLink({
  apiName: "operationValidatedBySimulation",
  one: {
    object: objNetworkOperation,
    metadata: {
      apiName: "simulationRuns",
      displayName: "simulationRuns",
      pluralDisplayName: "simulationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicsSimulationRun,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const actionRegisterNetworkNode = defineCreateObjectAction({
  objectType: objNetworkNode,
  apiName: "register-network-node",
  displayName: "Register Network Node",
  description: "Add a new node to the registered topology with initial reachability probe and bandwidth classification.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    hostname: reqStr(),
    ipAddress: reqStr(),
    nodeType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeLinkChange = defineCreateObjectAction({
  objectType: objNetworkOperation,
  apiName: "propose-link-change",
  displayName: "Propose Link Change",
  description: "Create a new operation to add, remove, or reroute a network link, triggering the governance pipeline.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    requestedBy: reqStr(),
    requestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernOperationDecision = defineCreateObjectAction({
  objectType: objNetworkOperation,
  apiName: "govern-operation-decision",
  displayName: "Govern Operation Decision",
  description: "Apply the governor's decision (approve, hold, or refuse) after connectivity-preservation BFS validation.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    requestedBy: reqStr(),
    requestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitApprovedOperation = defineCreateObjectAction({
  objectType: objNetworkOperation,
  apiName: "commit-approved-operation",
  displayName: "Commit Approved Operation",
  description: "Apply an approved operation to the live topology and record the commit in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    requestedBy: reqStr(),
    requestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPhysicsSimulation = defineCreateObjectAction({
  objectType: objPhysicsSimulationRun,
  apiName: "run-physics-simulation",
  displayName: "Run Physics Simulation",
  description: "Execute a simulated topology run to validate connectivity preservation before real-world link changes.",
  status: "active",
  parameterConfiguration: {
    simulationId: reqStr(),
    scenarioIndex: reqInt(),
    isRefusal: reqBool(),
    reachabilityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Record an immutable, hash-verified entry in the append-only audit ledger for any state transition.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actorIdentity: reqStr(),
    actionTimestamp: reqTs(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
