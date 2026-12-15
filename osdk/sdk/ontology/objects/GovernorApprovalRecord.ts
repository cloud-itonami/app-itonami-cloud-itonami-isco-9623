import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MeterReadingRoute } from './MeterReadingRoute.js';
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

export namespace GovernorApprovalRecord {
  export type PropertyKeys =
    | 'approvalId'
    | 'auditTrailHash'
    | 'createdAt'
    | 'decisionOutcome'
    | 'egressPermitted'
    | 'escalationLevel'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorTimestamp'
    | 'isFinalized'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly approvedRoutes: MeterReadingRoute.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalId'
     */
    readonly approvalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AuditTrailHash'
     */
    readonly auditTrailHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionOutcome'
     */
    readonly decisionOutcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EscalationLevel'
     */
    readonly escalationLevel: $PropType['integer'] | undefined;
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
     *   display name: 'GovernorTimestamp'
     */
    readonly governorTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFinalized'
     */
    readonly isFinalized: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GovernorApprovalRecord, GovernorApprovalRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorApprovalRecord.Props = keyof GovernorApprovalRecord.Props,
  > = $Osdk.Instance<GovernorApprovalRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorApprovalRecord.Props = keyof GovernorApprovalRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernorApprovalRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernorApprovalRecord';
  primaryKeyApiName: 'approvalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernorApprovalRecord.ObjectSet;
    props: GovernorApprovalRecord.Props;
    linksType: GovernorApprovalRecord.Links;
    strictProps: GovernorApprovalRecord.StrictProps;
    requiredProps: 'approvalId';
    apiName: 'GovernorApprovalRecord';
    description: 'An approval or escalation record produced by the MeterReadingGovernor during the :govern -> :decide -> :commit pipeline stage.';
    displayName: 'Governor Approval Record';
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
      approvedRoutes: $ObjectMetadata.Link<MeterReadingRoute, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'approvalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalId'
       */
      approvalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditTrailHash'
       */
      auditTrailHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionOutcome'
       */
      decisionOutcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EscalationLevel'
       */
      escalationLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'GovernorTimestamp'
       */
      governorTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFinalized'
       */
      isFinalized: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.GovernorApprovalRecord';
    status: 'ACTIVE';
    titleProperty: 'approvalId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernorApprovalRecord = {
  type: 'object',
  apiName: 'GovernorApprovalRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'approvalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernorApprovalRecord',
  },
} satisfies GovernorApprovalRecord & { internalDoNotUseMetadata: { rid: string } } as GovernorApprovalRecord;
