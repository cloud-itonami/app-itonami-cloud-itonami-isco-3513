import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runPhysicsSimulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRefusal: {
      displayName: 'IsRefusal';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reachabilityScore: {
      displayName: 'ReachabilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    scenarioIndex: {
      displayName: 'ScenarioIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    simulatedAt: {
      displayName: 'SimulatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    simulationId: {
      displayName: 'SimulationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAssertions: {
      displayName: 'TotalAssertions';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Execute a simulated topology run to validate connectivity preservation before real-world link changes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRefusal: ActionParam.PrimitiveType<'boolean'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reachabilityScore: ActionParam.PrimitiveType<'double'>;

    readonly scenarioIndex: ActionParam.PrimitiveType<'integer'>;

    readonly simulatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly simulationId: ActionParam.PrimitiveType<'string'>;

    readonly totalAssertions?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a simulated topology run to validate connectivity preservation before real-world link changes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runPhysicsSimulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runPhysicsSimulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a simulated topology run to validate connectivity preservation before real-world link changes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isRefusal
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"double">} reachabilityScore
 * @param {ActionParam.PrimitiveType<"integer">} scenarioIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [simulatedAt]
 * @param {ActionParam.PrimitiveType<"string">} simulationId
 * @param {ActionParam.PrimitiveType<"integer">} [totalAssertions]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runPhysicsSimulation extends ActionDefinition<runPhysicsSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runPhysicsSimulation';
    description: 'Execute a simulated topology run to validate connectivity preservation before real-world link changes.';
    displayName: 'Run Physics Simulation';
    modifiedEntities: {
      PhysicsSimulationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: runPhysicsSimulation.ParamsDefinition;
    rid: 'ri.action.run-physics-simulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-physics-simulation';

    signatures: runPhysicsSimulation.Signatures;
  };
  apiName: 'runPhysicsSimulation';
  type: 'action';
  unsanitizedApiName: 'run-physics-simulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runPhysicsSimulation: runPhysicsSimulation = {
  apiName: 'runPhysicsSimulation',
  type: 'action',
  unsanitizedApiName: 'run-physics-simulation',
  osdkMetadata: $osdkMetadata,
};
