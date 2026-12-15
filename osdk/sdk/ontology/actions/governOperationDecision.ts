import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace governOperationDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    connectivityPreserved: {
      displayName: 'ConnectivityPreserved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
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
    governanceDecision: {
      displayName: 'GovernanceDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requestedBy: {
      displayName: 'RequestedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Apply the governor's decision (approve, hold, or refuse) after connectivity-preservation BFS validation.
   */
  export interface Params {
    readonly connectivityPreserved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly requestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly requestedBy: ActionParam.PrimitiveType<'string'>;

    readonly riskScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply the governor's decision (approve, hold, or refuse) after connectivity-preservation BFS validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: governOperationDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<governOperationDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply the governor's decision (approve, hold, or refuse) after connectivity-preservation BFS validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [connectivityPreserved]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [governanceDecision]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"timestamp">} requestedAt
 * @param {ActionParam.PrimitiveType<"string">} requestedBy
 * @param {ActionParam.PrimitiveType<"double">} [riskScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface governOperationDecision extends ActionDefinition<governOperationDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'governOperationDecision';
    description: "Apply the governor's decision (approve, hold, or refuse) after connectivity-preservation BFS validation.";
    displayName: 'Govern Operation Decision';
    modifiedEntities: {
      NetworkOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: governOperationDecision.ParamsDefinition;
    rid: 'ri.action.govern-operation-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'govern-operation-decision';

    signatures: governOperationDecision.Signatures;
  };
  apiName: 'governOperationDecision';
  type: 'action';
  unsanitizedApiName: 'govern-operation-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const governOperationDecision: governOperationDecision = {
  apiName: 'governOperationDecision',
  type: 'action',
  unsanitizedApiName: 'govern-operation-decision',
  osdkMetadata: $osdkMetadata,
};
