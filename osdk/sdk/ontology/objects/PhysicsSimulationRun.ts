import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NetworkOperation } from './NetworkOperation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PhysicsSimulationRun {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRefusal'
    | 'operationId'
    | 'reachabilityScore'
    | 'scenarioIndex'
    | 'simulatedAt'
    | 'simulationId'
    | 'totalAssertions'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operations: $SingleLinkAccessor<NetworkOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRefusal'
     */
    readonly isRefusal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReachabilityScore'
     */
    readonly reachabilityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScenarioIndex'
     */
    readonly scenarioIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SimulatedAt'
     */
    readonly simulatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SimulationId'
     */
    readonly simulationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TotalAssertions'
     */
    readonly totalAssertions: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PhysicsSimulationRun, PhysicsSimulationRun.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhysicsSimulationRun.Props = keyof PhysicsSimulationRun.Props,
  > = $Osdk.Instance<PhysicsSimulationRun, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhysicsSimulationRun.Props = keyof PhysicsSimulationRun.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PhysicsSimulationRun extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PhysicsSimulationRun';
  primaryKeyApiName: 'simulationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PhysicsSimulationRun.ObjectSet;
    props: PhysicsSimulationRun.Props;
    linksType: PhysicsSimulationRun.Links;
    strictProps: PhysicsSimulationRun.StrictProps;
    requiredProps: 'simulationId';
    apiName: 'PhysicsSimulationRun';
    description: 'A simulated execution of the network topology under a proposed operation, used to validate connectivity preservation before real-world application.';
    displayName: 'Physics Simulation Run';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      operations: $ObjectMetadata.Link<NetworkOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'simulationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRefusal'
       */
      isRefusal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReachabilityScore'
       */
      reachabilityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScenarioIndex'
       */
      scenarioIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SimulatedAt'
       */
      simulatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SimulationId'
       */
      simulationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAssertions'
       */
      totalAssertions: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PhysicsSimulationRun';
    status: 'ACTIVE';
    titleProperty: 'simulationId';
    type: 'object';
    visibility: undefined;
  };
}

export const PhysicsSimulationRun = {
  type: 'object',
  apiName: 'PhysicsSimulationRun',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'simulationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PhysicsSimulationRun',
  },
} satisfies PhysicsSimulationRun & { internalDoNotUseMetadata: { rid: string } } as PhysicsSimulationRun;
