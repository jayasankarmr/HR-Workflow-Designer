import React from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { Canvas } from './components/Canvas';
import { NodeFormPanel } from './components/forms/NodeFormPanel';
import { SandboxPanel } from './components/SandboxPanel';
import { useWorkflowStore } from './store/useWorkflowStore';

const RightPanelManager = () => {
  const { selectedNodeId } = useWorkflowStore();
  
  if (selectedNodeId) {
    return <NodeFormPanel />;
  }
  return <SandboxPanel />;
};

export default function App() {
  return (
    <div className="bg-surface text-on-surface font-body overflow-hidden h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar />
        <main className="flex-1 relative canvas-bg overflow-hidden flex">
          <ReactFlowProvider>
            <Canvas />
            <RightPanelManager />
          </ReactFlowProvider>
        </main>
      </div>
      <Footer />
    </div>
  );
}
