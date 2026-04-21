import { AppNode, AppEdge, AutomationAction, SimulationResult } from '../types/workflow';

const mockAutomations: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'slack_message', label: 'Send Slack Message', params: ['channel', 'message'] },
  { id: 'update_workday', label: 'Update Workday Status', params: ['employeeId', 'status'] },
];

export const getAutomations = async (): Promise<AutomationAction[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockAutomations);
    }, 400); // simulate network latency
  });
};

export const simulateWorkflow = async (nodes: AppNode[], edges: AppEdge[]): Promise<SimulationResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const logs: string[] = [];
      const startNodes = nodes.filter(n => n.type === 'startNode');
      
      if (startNodes.length === 0) {
        resolve({ logs: ['Validation Error: No Start Node found in the workflow.'], status: 'ERROR' });
        return;
      }
      if (startNodes.length > 1) {
        resolve({ logs: ['Validation Error: Multiple Start Nodes found.'], status: 'ERROR' });
        return;
      }
      
      let currentNodeId: string | undefined = startNodes[0].id;
      let stepCount = 0;
      const MAX_STEPS = 50;

      logs.push('--- Starting Workflow Simulation ---');
      
      while (currentNodeId && stepCount < MAX_STEPS) {
        stepCount++;
        const node = nodes.find(n => n.id === currentNodeId);
        if (!node) {
          logs.push(`Error: Node with id ${currentNodeId} not found.`);
          break;
        }

        logs.push(`Step ${stepCount}: Executing [${node.type}] - ${node.data.title || node.id}`);
        
        if (node.type === 'automatedNode') {
          logs.push(`  -> Action: ${node.data.actionId || 'None'} with params: ${JSON.stringify(node.data.actionParams || {})}`);
        } else if (node.type === 'endNode') {
          logs.push(`  -> ${node.data.endMessage}`);
          logs.push('--- Workflow Completed Successfully ---');
          break; // Simulation ends normally here
        }

        // Find next connected edge
        // Note: For approval points with multiple branches (target handles), we simulate taking the first available branch for simplicity
        const outgoingEdges = edges.filter(e => e.source === currentNodeId);
        if (outgoingEdges.length === 0) {
          if ((node.type as string) !== 'endNode') {
             logs.push(`Process stopped: No outgoing connections from ${node.data.title || node.id}`);
          }
          break;
        }

        // Simple traversal
        currentNodeId = outgoingEdges[0].target;
      }

      if (stepCount >= MAX_STEPS) {
        logs.push('Error: Max steps reached. Possible infinite loop detected.');
        resolve({ logs, status: 'ERROR' });
        return;
      }

      resolve({ logs, status: 'SUCCESS' });
    }, 800);
  });
};
