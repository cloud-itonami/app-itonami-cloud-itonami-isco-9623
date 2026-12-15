import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestSupplyRestock {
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
    fulfilledDate: {
      displayName: 'FulfilledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    machineId: {
      displayName: 'MachineId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderType: {
      displayName: 'OrderType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    requestedDate: {
      displayName: 'RequestedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Initiates a supply coordination order for vending machine restocking or equipment replenishment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fulfilledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly machineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly orderType: ActionParam.PrimitiveType<'string'>;

    readonly quantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly requestedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a supply coordination order for vending machine restocking or equipment replenishment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestSupplyRestock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestSupplyRestock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a supply coordination order for vending machine restocking or equipment replenishment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} fulfilledDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"string">} [machineId]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} orderType
 * @param {ActionParam.PrimitiveType<"integer">} [quantity]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestSupplyRestock extends ActionDefinition<requestSupplyRestock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestSupplyRestock';
    description: 'Initiates a supply coordination order for vending machine restocking or equipment replenishment.';
    displayName: 'Request Supply Restock';
    modifiedEntities: {
      SupplyCoordinationOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: requestSupplyRestock.ParamsDefinition;
    rid: 'ri.action.request-supply-restock';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-supply-restock';

    signatures: requestSupplyRestock.Signatures;
  };
  apiName: 'requestSupplyRestock';
  type: 'action';
  unsanitizedApiName: 'request-supply-restock';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestSupplyRestock: requestSupplyRestock = {
  apiName: 'requestSupplyRestock',
  type: 'action',
  unsanitizedApiName: 'request-supply-restock',
  osdkMetadata: $osdkMetadata,
};
