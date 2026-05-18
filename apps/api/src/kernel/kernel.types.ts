export type PublicationState =
  | 'draft'
  | 'in_review'
  | 'approved'
  | 'rejected'
  | 'published';

export type WorkflowAction =
  | 'submit_review'
  | 'approve'
  | 'reject'
  | 'publish'
  | 'reset_draft';

export interface ContentAttachmentInput {
  assetId: string;
  label: string;
}

export interface ContentMetadataInput {
  [key: string]: unknown;
}
