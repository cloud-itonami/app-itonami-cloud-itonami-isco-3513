import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NetworkNode } from './NetworkNode.js';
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

export namespace NetworkLink {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPlanned'
    | 'lastModified'
    | 'linkCapacityMbps'
    | 'linkId'
    | 'linkStatus'
    | 'nodeId'
    | 'sourceNodeId'
    | 'targetNodeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly connectedNodes: $SingleLinkAccessor<NetworkNode>;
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
     *   display name: 'IsPlanned'
     */
    readonly isPlanned: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkCapacityMbps'
     */
    readonly linkCapacityMbps: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkId'
     */
    readonly linkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LinkStatus'
     */
    readonly linkStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceNodeId'
     */
    readonly sourceNodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetNodeId'
     */
    readonly targetNodeId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<NetworkLink, NetworkLink.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NetworkLink.Props = keyof NetworkLink.Props,
  > = $Osdk.Instance<NetworkLink, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NetworkLink.Props = keyof NetworkLink.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NetworkLink extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NetworkLink';
  primaryKeyApiName: 'linkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NetworkLink.ObjectSet;
    props: NetworkLink.Props;
    linksType: NetworkLink.Links;
    strictProps: NetworkLink.StrictProps;
    requiredProps: 'linkId';
    apiName: 'NetworkLink';
    description: 'A directed or bidirectional connection between two network nodes, forming the edges of the topology graph.';
    displayName: 'Network Link';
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
      connectedNodes: $ObjectMetadata.Link<NetworkNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'linkId';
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
       *   display name: 'IsPlanned'
       */
      isPlanned: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkCapacityMbps'
       */
      linkCapacityMbps: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkId'
       */
      linkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkStatus'
       */
      linkStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceNodeId'
       */
      sourceNodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetNodeId'
       */
      targetNodeId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.NetworkLink';
    status: 'ACTIVE';
    titleProperty: 'linkId';
    type: 'object';
    visibility: undefined;
  };
}

export const NetworkLink = {
  type: 'object',
  apiName: 'NetworkLink',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'linkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NetworkLink',
  },
} satisfies NetworkLink & { internalDoNotUseMetadata: { rid: string } } as NetworkLink;
