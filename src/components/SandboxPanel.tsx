import React, { useState } from 'react';
import { useWorkflowStore } from '../store/useWorkflowStore';
import { simulateWorkflow } from '../api/mockApi';
import { Play, Activity, Terminal } from 'lucide-react';

export const SandboxPanel: React.FC = () => {
  const { nodes, edges } = useWorkflowStore();
  const [logs, setLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState<'SUCCESS' | 'ERROR' | null>(null);

  const handleSimulate = async () => {
    setIsRunning(true);
    setLogs(['Serializing workflow graph...', `Nodes: ${nodes.length}, Edges: ${edges.length}`, 'Sending to /simulate API...']);
    setStatus(null);
    
    try {
      const result = await simulateWorkflow(nodes, edges);
      setLogs(prev => [...prev, ...result.logs]);
      setStatus(result.status);
    } catch (error) {
      setLogs(prev => [...prev, 'Simulation failed with unexpected error.']);
      setStatus('ERROR');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="w-80 bg-surface-bright dark:bg-slate-900 border-l border-outline-variant/20 h-full flex flex-col relative z-40 shadow-xl overflow-hidden">
      <div className="p-4 border-b border-outline-variant/20 bg-surface-container-high dark:bg-slate-800">
        <div className="flex items-center gap-2 mb-2">
          <Activity size={18} className="text-primary" />
          <h3 className="font-headline text-lg font-bold text-on-surface">Sandbox Testing</h3>
        </div>
        <p className="text-xs text-on-surface-variant font-body mb-4">Validate and simulate workflow logic step-by-step.</p>
        
        <button 
          onClick={handleSimulate}
          disabled={isRunning}
          className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-body font-medium px-4 py-2 text-sm rounded-md hover:opacity-90 transition-opacity duration-200 shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Play size={16} fill="currentColor" />
          <span>{isRunning ? 'Running Simulation...' : 'Run Simulation'}</span>
        </button>
      </div>

      <div className="flex-1 bg-inverse-surface text-on-tertiary font-mono text-xs p-4 overflow-y-auto">
        <div className="flex items-center gap-2 mb-3 text-secondary-fixed">
          <Terminal size={14} />
          <span>Console Output</span>
        </div>
        <div className="space-y-1">
          {logs.length === 0 && <span className="text-slate-500 italic">No output. Run simulation to see logs.</span>}
          {logs.map((log, index) => (
            <div key={index} className={`${log.includes('Error') ? 'text-[#ffb3ac]' : 'text-slate-300'}`}>
              <span className="text-slate-500 mr-2">{(index + 1).toString().padStart(2, '0')}:</span>
              {log}
            </div>
          ))}
        </div>
        {status && (
          <div className={`mt-4 p-2 rounded border ${status === 'SUCCESS' ? 'border-node-success text-node-success bg-node-success/10' : 'border-error text-[#ffb3ac] bg-error/10'}`}>
            Simulation Finished with status: {status}
          </div>
        )}
      </div>
    </div>
  );
};
