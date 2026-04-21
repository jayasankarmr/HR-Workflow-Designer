import React from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Play } from 'lucide-react';
import { WorkflowNodeData } from '../../types/workflow';

export const StartNode = ({ data, selected }: any) => {
  return (
    <div className={`w-64 bg-surface-container-lowest rounded-xl shadow-[0_8px_24px_-4px_rgba(25,28,30,0.04)] border-l-4 border-node-success flex flex-col hover:shadow-[0_12px_32px_-4px_rgba(25,28,30,0.08)] transition-shadow duration-200 ${selected ? 'ring-2 ring-primary/20' : ''}`}>
      <div className="p-4 border-b border-outline-variant/10">
        <div className="flex items-center gap-2">
          <Play size={16} className="text-node-success" fill="currentColor" />
          <h3 className="font-headline font-semibold text-on-surface text-sm">{data.title || 'Start Node'}</h3>
        </div>
        {data.description && <p className="text-xs text-on-surface-variant font-body mt-1">{data.description}</p>}
      </div>
      <Handle 
        type="source" 
        position={Position.Right} 
        className="w-3 h-3 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-full hover:border-primary transition-colors cursor-crosshair"
      />
    </div>
  );
};
