import React, { useRef, useCallback } from 'react';
import { ReactFlow, Background, BackgroundVariant, Controls, Panel, ReactFlowInstance } from '@xyflow/react';
import { useWorkflowStore } from '../store/useWorkflowStore';
import { nodeTypes } from './nodes';
import { AppNode, NodeType } from '../types/workflow';

let id = 0;
const getId = () => `dndnode_${id++}`;

export const Canvas: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = React.useState<ReactFlowInstance | null>(null);

  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    setSelectedNodeId
  } = useWorkflowStore();

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const type = useWorkflowStore.getState().draggedType as NodeType | null;

      if (!type) {
        return;
      }

      const position = reactFlowInstance?.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      }) || { x: 0, y: 0 };

      const newNode: AppNode = {
        id: getId(),
        type,
        position,
        data: { title: `New ${type.replace('Node', '')}` },
      };

      addNode(newNode);
    },
    [reactFlowInstance, addNode]
  );
  
  const onSelectionChange = useCallback((params: { nodes: AppNode[] }) => {
    if (params.nodes.length === 1) {
      setSelectedNodeId(params.nodes[0].id);
    } else {
      setSelectedNodeId(null);
    }
  }, [setSelectedNodeId]);

  return (
    <div className="flex-1 h-full relative" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange as any}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        onSelectionChange={onSelectionChange as any}
        defaultEdgeOptions={{ animated: true, type: 'smoothstep', style: { strokeWidth: 2, stroke: 'var(--tw-colors-outline-variant)' } }}
        fitView
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="var(--tw-colors-outline-variant)" />
        <Controls showInteractive={false} className="bg-surface-container-lowest/80 backdrop-blur-lg rounded-full shadow-lg border border-outline-variant/15 flex flex-row !p-1 !gap-1" />
        
        {/* Floating Controls similar to Stitch Design */}
        <Panel position="bottom-right" className="bg-surface-container-lowest/80 backdrop-blur-lg p-2 rounded-full shadow-lg border border-outline-variant/15 flex items-center gap-2 m-6">
          <span className="text-xs font-body font-medium px-2 text-on-surface">Zoom / Pan</span>
        </Panel>
      </ReactFlow>
    </div>
  );
};
