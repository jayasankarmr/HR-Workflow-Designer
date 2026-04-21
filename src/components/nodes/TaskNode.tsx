import React from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { CheckSquare, MoreVertical } from 'lucide-react';
import { WorkflowNodeData } from '../../types/workflow';

export const TaskNode = ({ data, selected }: any) => {
  return (
    <div className={`w-72 bg-surface-container-lowest rounded-xl shadow-[0_8px_24px_-4px_rgba(25,28,30,0.04)] border-l-4 border-primary flex flex-col relative z-10 transition-all duration-200 cursor-grab ${selected ? 'ring-2 ring-primary/40 shadow-[0_12px_32px_-4px_rgba(25,28,30,0.08)]' : ''}`}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CheckSquare size={16} className="text-primary" />
            <h3 className="font-headline font-semibold text-on-surface text-sm">{data.title || 'New Task'}</h3>
          </div>
          <MoreVertical size={16} className="text-outline-variant cursor-pointer hover:text-on-surface" />
        </div>
        
        {data.description && <p className="text-xs text-on-surface-variant font-body mb-3">{data.description}</p>}

        <div className="space-y-2 pt-3 border-t border-outline-variant/10">
          <div className="flex items-center justify-between text-xs font-body">
            <span className="text-on-surface-variant">Assignee</span>
            <span className="text-on-surface font-medium">{data.assignee || 'Unassigned'}</span>
          </div>
          {data.dueDate && (
            <div className="flex items-center justify-between text-xs font-body">
              <span className="text-on-surface-variant">Due Date</span>
              <span className="bg-surface-container-high px-2 py-0.5 rounded text-on-surface">{data.dueDate}</span>
            </div>
          )}
        </div>
      </div>
      
      <Handle 
        type="target" 
        position={Position.Left} 
        className="w-3 h-3 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-full cursor-crosshair"
      />
      <Handle 
        type="source" 
        position={Position.Right} 
        className="w-3 h-3 bg-primary border-2 border-surface-container-lowest rounded-full cursor-crosshair ring-4 ring-primary/10"
      />
    </div>
  );
};
