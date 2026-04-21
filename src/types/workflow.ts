import { Node, Edge } from '@xyflow/react';

export type NodeType = 'startNode' | 'taskNode' | 'approvalNode' | 'automatedNode' | 'endNode';

export interface WorkflowNodeData extends Record<string, unknown> {
  title?: string;
  description?: string;
  // Start Node
  metadata?: Record<string, string>;
  // Task Node
  assignee?: string;
  dueDate?: string;
  customFields?: Record<string, string>;
  // Approval Node
  approverRole?: string;
  autoApproveThreshold?: number;
  // Automated Step Node
  actionId?: string;
  actionParams?: Record<string, string>;
  // End Node
  endMessage?: string;
  isSummary?: boolean;
}

export type AppNode = Node<WorkflowNodeData, NodeType>;
export type AppEdge = Edge;

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationResult {
  logs: string[];
  status: 'SUCCESS' | 'ERROR';
}
