import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditTrailHash: {
      displayName: 'AuditTrailHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    escalationLevel: {
      displayName: 'EscalationLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    governorTimestamp: {
      displayName: 'GovernorTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Escalates a governor decision from :request-approval to human review when the escalation threshold is exceeded.
   */
  export interface Params {
    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly auditTrailHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escalationLevel: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a governor decision from :request-approval to human review when the escalation threshold is exceeded.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a governor decision from :request-approval to human review when the escalation threshold is exceeded.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"string">} [auditTrailHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} escalationLevel
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} governorTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateGovernorDecision extends ActionDefinition<escalateGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateGovernorDecision';
    description: 'Escalates a governor decision from :request-approval to human review when the escalation threshold is exceeded.';
    displayName: 'Escalate Governor Decision';
    modifiedEntities: {
      GovernorApprovalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateGovernorDecision.ParamsDefinition;
    rid: 'ri.action.escalate-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-governor-decision';

    signatures: escalateGovernorDecision.Signatures;
  };
  apiName: 'escalateGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'escalate-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateGovernorDecision: escalateGovernorDecision = {
  apiName: 'escalateGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'escalate-governor-decision',
  osdkMetadata: $osdkMetadata,
};
