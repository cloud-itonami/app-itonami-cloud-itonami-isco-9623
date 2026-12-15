import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMeterReading {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meterId: {
      displayName: 'MeterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    readingId: {
      displayName: 'ReadingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    readingMethod: {
      displayName: 'ReadingMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    readingTimestamp: {
      displayName: 'ReadingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    readingValue: {
      displayName: 'ReadingValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Captures a new meter reading value with timestamp and method, submitting it to the advisor for verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meterId: ActionParam.PrimitiveType<'string'>;

    readonly readingId: ActionParam.PrimitiveType<'string'>;

    readonly readingMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly readingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly readingValue: ActionParam.PrimitiveType<'double'>;

    readonly routeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Captures a new meter reading value with timestamp and method, submitting it to the advisor for verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMeterReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMeterReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Captures a new meter reading value with timestamp and method, submitting it to the advisor for verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} meterId
 * @param {ActionParam.PrimitiveType<"string">} readingId
 * @param {ActionParam.PrimitiveType<"string">} [readingMethod]
 * @param {ActionParam.PrimitiveType<"timestamp">} readingTimestamp
 * @param {ActionParam.PrimitiveType<"double">} readingValue
 * @param {ActionParam.PrimitiveType<"string">} [routeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMeterReading extends ActionDefinition<recordMeterReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMeterReading';
    description: 'Captures a new meter reading value with timestamp and method, submitting it to the advisor for verification.';
    displayName: 'Record Meter Reading';
    modifiedEntities: {
      MeterReadingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMeterReading.ParamsDefinition;
    rid: 'ri.action.record-meter-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-meter-reading';

    signatures: recordMeterReading.Signatures;
  };
  apiName: 'recordMeterReading';
  type: 'action';
  unsanitizedApiName: 'record-meter-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMeterReading: recordMeterReading = {
  apiName: 'recordMeterReading',
  type: 'action',
  unsanitizedApiName: 'record-meter-reading',
  osdkMetadata: $osdkMetadata,
};
