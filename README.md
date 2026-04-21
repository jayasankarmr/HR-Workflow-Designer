# HR Workflow Designer Module

This project implements a React Flow-based HR Workflow Designer module using Vite, React, TypeScript, and Tailwind CSS. It is a functional prototype built based on the "Clinical Vitality" and "Tonal Authority" design principles, translating high-end UI design specifications into a robust drag-and-drop workflow editor.

## Architecture

The project follows a component-driven architecture with clean separation between the UI shell, state management, and the canvas functionality.

### Core Structure:
- **`src/components/`**: Houses all React components.
  - **`nodes/`**: Contains the custom React Flow node definitions (`StartNode`, `TaskNode`, etc.). Each node is built exactly to the required specification with custom Handles, styling, and status indications.
  - **`forms/`**: Holds the `NodeFormPanel`, the dynamic settings menu that appears when a user clicks on any node.
  - **`SandboxPanel`**: A side-panel dedicated to validation and execution simulation logic.
- **`src/store/`**: Contains the Zustand global store (`useWorkflowStore`). The store holds the single source of truth for the nodes, edges, selection state, and the dispatcher functions used by React Flow. This decoupling ensures that any component (like the Node Edit Forms) can modify the canvas without prop-drilling or large contexts.
- **`src/api/`**: Contains mock API logic (`mockApi.ts`) simulating async actions (`/automations` and `/simulate`).

## Design Decisions

1. **State Management (Zustand)**: Selected over Redux/Context for its minimal boilerplate and immediate compatibility with React Flow's reactive data cycles. React Flow works extremely well with Zustand because it inherently prevents unnecessary parent re-renders.
2. **Styling (Tailwind CSS)**: Leveraged custom theme extensions in `tailwind.config.js` to implement the strict UI constraint rules provided (e.g. "No-Line Rule", "Tonal Authority"). Features like "Glassmorphism" are achieved using Tailwind's `backdrop-blur` and composite alpha-channel colors.
3. **Canvas Interaction**:
   - HTML5 Drag and Drop API was wired to cleanly pass `NodeType` data from the Sidebar into the React Flow Canvas `onDrop` event handler.
   - Using custom Handles allows precision over Edge logic and prevents "cluttered" UI connections.
4. **Validation Logic**: Handled directly in the Mock API (`simulateWorkflow`) to simulate backend-driven graph traversals, though basic client-side edge limits could be added on the handles if required.

## How to Run

1. Ensure you have Node.js installed (v18+).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the displayed `localhost` URL in your browser.

## Assumptions

- Mock API endpoints were simulated locally through asynchronous timeout layers instead of a full Express backend for sheer speed and ease of execution in a pure Frontend environment.
- Form inputs update the workflow model (`nodes` property in Zustand) on every keystroke. In a larger app, we might want to debounce these changes if node objects get extremely heavy.
- Edges act strictly as control-flow links (no data transport payload logic defined for edges).

## Future Improvements (With More Time)

- **Undo/Redo Stack**: Implement a history slice inside the Zustand store to allow CTR/CMD + Z operations.
- **Workflow Persistence**: Wire up `localStorage` or session storage hook onto the Zustand store to preserve state across page reloads.
- **Canvas Mini-Map**: Add `@xyflow/react` `<MiniMap />` configured to mirror the 'surface-container' styling.
- **Advanced Graph Validation**: Real-time cycle detection (using Tarjan's or simple DFS) rendering visual error states directly onto node component borders.
- **Export/Import**: Add buttons to serialize the `nodes` and `edges` arrays to `JSON.stringify` blobs for downloading, and vice-versa.
