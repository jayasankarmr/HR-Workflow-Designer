import React from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Square } from 'lucide-react';
import { WorkflowNodeData } from '../../types/workflow';

export const EndNode = ({ data, selected }: any) => {
  return (
    <div className={`w-64 bg-surface-container-lowest rounded-xl shadow-[0_8px_24px_-4px_rgba(25,28,30,0.04)] border-l-4 border-error flex flex-col relative z-10 hover:shadow-[0_12px_32px_-4px_rgba(25,28,30,0.08)] transition-shadow duration-200 ${selected ? 'ring-2 ring-error/20' : ''}`}>
      <div className="p-4 border-b border-outline-variant/10">
        <div className="flex items-center gap-2">
          <Square size={16} className="text-error" fill="currentColor" />
          <h3 className="font-headline font-semibold text-on-surface text-sm">{data.title || 'End Workflow'}</h3>
        </div>
        {data.endMessage && <p className="text-xs text-on-surface-variant font-body mt-1">{data.endMessage}</p>}
      </div>
      <Handle 
        type="target" 
        position={Position.Left} 
        className="w-3 h-3 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-full hover:border-error transition-colors cursor-crosshair"
      />
    </div>
  );
};
