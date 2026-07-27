export interface WorkflowDetailField {
  label: string;
  value: string;
  required: boolean;
  warning?: string;
}

export interface WorkflowActionPayload {
  runId: string;
  outcomeCode: string;
  note: string;
  fields: { label: string; value: string; required: boolean }[];
}
