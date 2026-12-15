import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MeterReadingRoute } from './MeterReadingRoute.js';
import type { SupplyCoordinationOrder } from './SupplyCoordinationOrder.js';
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

export namespace VendingMachineUnit {
  export type PropertyKeys =
    | 'collectedAmount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastCollectionDate'
    | 'machineId'
    | 'machineLocation'
    | 'machineStatus'
    | 'needsRestock'
    | 'routeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredByRoutes: $SingleLinkAccessor<MeterReadingRoute>;
    readonly supplyOrders: SupplyCoordinationOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CollectedAmount'
     */
    readonly collectedAmount: $PropType['double'] | undefined;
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
     *   display name: 'LastCollectionDate'
     */
    readonly lastCollectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MachineId'
     */
    readonly machineId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MachineLocation'
     */
    readonly machineLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MachineStatus'
     */
    readonly machineStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NeedsRestock'
     */
    readonly needsRestock: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<VendingMachineUnit, VendingMachineUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VendingMachineUnit.Props = keyof VendingMachineUnit.Props,
  > = $Osdk.Instance<VendingMachineUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VendingMachineUnit.Props = keyof VendingMachineUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VendingMachineUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VendingMachineUnit';
  primaryKeyApiName: 'machineId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VendingMachineUnit.ObjectSet;
    props: VendingMachineUnit.Props;
    linksType: VendingMachineUnit.Links;
    strictProps: VendingMachineUnit.StrictProps;
    requiredProps: 'machineId';
    apiName: 'VendingMachineUnit';
    description: 'A physical vending machine unit tracked for collection scheduling, cash-handling integrity, and supply coordination.';
    displayName: 'Vending Machine Unit';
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
      coveredByRoutes: $ObjectMetadata.Link<MeterReadingRoute, false>;
      supplyOrders: $ObjectMetadata.Link<SupplyCoordinationOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'machineId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CollectedAmount'
       */
      collectedAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'LastCollectionDate'
       */
      lastCollectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineId'
       */
      machineId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineLocation'
       */
      machineLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineStatus'
       */
      machineStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NeedsRestock'
       */
      needsRestock: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.VendingMachineUnit';
    status: 'ACTIVE';
    titleProperty: 'machineId';
    type: 'object';
    visibility: undefined;
  };
}

export const VendingMachineUnit = {
  type: 'object',
  apiName: 'VendingMachineUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'machineId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VendingMachineUnit',
  },
} satisfies VendingMachineUnit & { internalDoNotUseMetadata: { rid: string } } as VendingMachineUnit;
