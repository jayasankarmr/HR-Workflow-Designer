const fs = require('fs');
const files = ['StartNode', 'TaskNode', 'ApprovalNode', 'AutomatedNode', 'EndNode'];
files.forEach(f => {
  let p = 'src/components/nodes/' + f + '.tsx';
  let c = fs.readFileSync(p, 'utf8');
  c = c.replace(/NodeProps<AppNode>/g, 'any');
  fs.writeFileSync(p, c);
});
let ind = 'src/components/nodes/index.ts';
let ic = fs.readFileSync(ind, 'utf8');
ic = ic.replace(/export const nodeTypes: NodeTypes = {/g, 'export const nodeTypes: any = {');
fs.writeFileSync(ind, ic);
