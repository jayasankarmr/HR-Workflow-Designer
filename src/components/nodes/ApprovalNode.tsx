import React from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { ShieldCheck, MoreVertical } from 'lucide-react';
import { WorkflowNodeData } from '../../types/workflow';

export const ApprovalNode = ({ data, selected }: any) => {
  return (
    <div className={`w-72 bg-surface-container-lowest rounded-xl shadow-[0_8px_24px_-4px_rgba(25,28,30,0.04)] border-l-4 border-node-warning flex flex-col relative z-10 transition-all duration-200 ${selected ? 'ring-2 ring-node-warning/40 shadow-[0_12px_32px_-4px_rgba(25,28,30,0.08)]' : ''}`}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-node-warning" />
            <h3 className="font-headline font-semibold text-on-surface text-sm">{data.title || 'Manager Approval'}</h3>
          </div>
          <MoreVertical size={16} className="text-outline-variant cursor-pointer hover:text-on-surface" />
        </div>
        <p className="text-xs text-on-surface-variant font-body mb-3">{data.description || 'Wait for approval.'}</p>
        
        <div className="flex items-center justify-between text-xs font-body mb-3">
          <span className="text-on-surface-variant">Approver Role</span>
          <span className="bg-surface-container-high px-2 py-0.5 rounded text-on-surface font-medium">{data.approverRole || 'Manager'}</span>
        </div>

        <div className="flex gap-2 pt-3 border-t border-outline-variant/10">
          <span className="text-[10px] uppercase tracking-wider font-semibold text-node-success bg-node-success/10 px-2 py-1 rounded">Approve Path</span>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-error bg-error/10 px-2 py-1 rounded">Reject Path</span>
        </div>
      </div>
      
      <Handle 
        type="target" 
        position={Position.Left} 
        className="w-3 h-3 bg-node-warning border-2 border-surface-container-lowest rounded-full cursor-crosshair"
      />
      <Handle 
        type="source" 
        id="approve"
        position={Position.Right} 
        style={{ top: '40%' }}
        className="w-3 h-3 bg-surface-container-lowest border-2 border-node-success rounded-full hover:bg-node-success cursor-crosshair"
      />
      <Handle 
        type="source" 
        id="reject"
        position={Position.Right} 
        style={{ top: '70%' }}
        className="w-3 h-3 bg-surface-container-lowest border-2 border-error rounded-full hover:bg-error cursor-crosshair"
      />
    </div>
  );
};
