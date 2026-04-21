import React from 'react';
import { Play, CheckSquare, ShieldCheck, Zap, Square, PlusSquare, HelpCircle, FileText } from 'lucide-react';
import { NodeType } from '../types/workflow';
import { useWorkflowStore } from '../store/useWorkflowStore';

interface DraggableNodeProps {
  type: NodeType;
  label: string;
  icon: React.ReactNode;
  colorClass: string;
}

const DraggableNode: React.FC<DraggableNodeProps> = ({ type, label, icon, colorClass }) => {
  const setDraggedType = useWorkflowStore((state) => state.setDraggedType);

  const onDragStart = (event: React.DragEvent<HTMLDivElement>) => {
    event.dataTransfer.setData('application/reactflow', type);
    event.dataTransfer.effectAllowed = 'move';
    setDraggedType(type);
  };

  return (
    <div
      className={`hover:bg-slate-200/50 hover:translate-x-1 transition-transform duration-200 cursor-grab active:cursor-grabbing flex items-center gap-3 p-3 rounded-lg border border-transparent hover:border-outline-variant/30 text-slate-700 dark:text-slate-300`}
      onDragStart={onDragStart}
      draggable
    >
      <div className={colorClass}>{icon}</div>
      <span className="capitalize font-medium text-sm">{label}</span>
    </div>
  );
};

export const Sidebar: React.FC = () => {
  return (
    <aside className="font-body text-sm tracking-wide bg-[#f2f4f6] dark:bg-slate-900 border-r border-[#191c1e]/10 h-full w-64 flex flex-col p-4 shrink-0 z-40">
      <div className="mb-6 px-2">
        <h2 className="font-headline text-lg font-bold text-on-surface mb-1">Node Library</h2>
        <p className="text-xs text-on-surface-variant normal-case">Drag to canvas</p>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-1 pr-2">
        <DraggableNode
          type="startNode"
          label="Start"
          icon={<Play size={20} fill="currentColor" />}
          colorClass="text-node-success"
        />
        <DraggableNode
          type="taskNode"
          label="Task"
          icon={<CheckSquare size={20} />}
          colorClass="text-primary"
        />
        <DraggableNode
          type="approvalNode"
          label="Approval"
          icon={<ShieldCheck size={20} />}
          colorClass="text-node-warning"
        />
        <DraggableNode
          type="automatedNode"
          label="Automated Step"
          icon={<Zap size={20} />}
          colorClass="text-tertiary"
        />
        <DraggableNode
          type="endNode"
          label="End"
          icon={<Square size={20} fill="currentColor" />}
          colorClass="text-error"
        />
      </div>

      <div className="mt-4 pt-4 border-t border-outline-variant/20 mb-4">
        <button className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface font-body font-medium px-4 py-2 text-sm rounded-md hover:bg-surface transition-colors duration-200 mb-4 flex items-center justify-center gap-2">
          <PlusSquare size={16} />
          <span>Add Custom Node</span>
        </button>
        <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
          <a className="flex items-center justify-center gap-2 hover:bg-slate-200/50 p-2 rounded-md transition-colors w-full cursor-pointer" href="#">
            <HelpCircle size={16} />
            <span className="capitalize text-xs">Help</span>
          </a>
          <a className="flex items-center justify-center gap-2 hover:bg-slate-200/50 p-2 rounded-md transition-colors w-full cursor-pointer" href="#">
            <FileText size={16} />
            <span className="capitalize text-xs">Docs</span>
          </a>
        </div>
      </div>
    </aside>
  );
};
