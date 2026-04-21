import React, { useEffect, useState } from 'react';
import { useWorkflowStore } from '../../store/useWorkflowStore';
import { getAutomations } from '../../api/mockApi';
import { AutomationAction } from '../../types/workflow';

export const NodeFormPanel: React.FC = () => {
  const { nodes, selectedNodeId, updateNodeData } = useWorkflowStore();
  const [automations, setAutomations] = useState<AutomationAction[]>([]);

  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  if (!selectedNodeId) return null;

  const node = nodes.find(n => n.id === selectedNodeId);
  if (!node) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    updateNodeData(selectedNodeId, { [e.target.name]: e.target.value });
  };
  
  const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeData(selectedNodeId, { [e.target.name]: e.target.checked });
  };

  return (
    <div className="w-80 bg-[#f2f4f6] dark:bg-slate-900 border-l border-outline-variant/20 h-full flex flex-col relative z-40 shadow-xl overflow-y-auto">
      <div className="p-4 border-b border-outline-variant/20 sticky top-0 bg-[#f2f4f6] dark:bg-slate-900 z-10">
        <h3 className="font-headline text-lg font-bold text-on-surface">Configuration</h3>
        <p className="text-xs text-on-surface-variant mt-1 capitalize">{node.type.replace('Node', ' Node')} Properties</p>
      </div>

      <div className="p-4 flex flex-col gap-4 font-body">
        {/* Title is common for all nodes except maybe EndNode, but let's allow it */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Title</label>
          <input
            name="title"
            value={node.data.title || ''}
            onChange={handleChange}
            className="bg-surface-container-lowest border border-outline-variant/30 rounded-md p-2 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="Node Title"
          />
        </div>

        {(node.type === 'taskNode' || node.type === 'startNode') && (
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Description</label>
            <textarea
              name="description"
              value={node.data.description || ''}
              onChange={handleChange}
              rows={3}
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-md p-2 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
              placeholder="Enter explanation..."
            />
          </div>
        )}

        {node.type === 'taskNode' && (
          <>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Assignee</label>
              <input
                name="assignee"
                value={node.data.assignee || ''}
                onChange={handleChange}
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-md p-2 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none transition-all"
                placeholder="e.g. Hiring Manager"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={node.data.dueDate || ''}
                onChange={handleChange}
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-md p-2 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>
          </>
        )}

        {node.type === 'approvalNode' && (
          <>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Approver Role</label>
              <select
                name="approverRole"
                value={node.data.approverRole || 'Manager'}
                onChange={handleChange}
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-md p-2 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none transition-all"
              >
                <option value="Manager">Manager</option>
                <option value="HRBP">HRBP</option>
                <option value="Director">Director</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Auto-approve threshold (Days)</label>
              <input
                type="number"
                name="autoApproveThreshold"
                value={node.data.autoApproveThreshold || ''}
                onChange={handleChange}
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-md p-2 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none transition-all"
                placeholder="e.g. 3"
              />
            </div>
          </>
        )}

        {node.type === 'automatedNode' && (
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Action Type</label>
            <select
              name="actionId"
              value={node.data.actionId || ''}
              onChange={handleChange}
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-md p-2 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none transition-all"
            >
              <option value="">Select Action...</option>
              {automations.map(a => (
                <option key={a.id} value={a.id}>{a.label}</option>
              ))}
            </select>
            {node.data.actionId && automations.find(a => a.id === node.data.actionId) && (
               <div className="mt-2 text-xs text-primary font-medium bg-primary/10 p-2 rounded">
                 Params to configure: {automations.find(a => a.id === node.data.actionId)?.params.join(', ')}
               </div>
            )}
          </div>
        )}

        {node.type === 'endNode' && (
          <>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">End Message</label>
              <input
                name="endMessage"
                value={node.data.endMessage || ''}
                onChange={handleChange}
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-md p-2 text-sm text-on-surface focus:ring-1 focus:ring-primary outline-none transition-all"
                placeholder="Process successfully finished"
              />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                name="isSummary"
                id="isSummary"
                checked={node.data.isSummary || false}
                onChange={handleToggle}
                className="w-4 h-4 text-primary bg-surface-container-lowest border-outline-variant/30 rounded"
              />
              <label htmlFor="isSummary" className="text-sm font-medium text-on-surface">Generate summary report</label>
            </div>
          </>
        )}

      </div>
    </div>
  );
};
