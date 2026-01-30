import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ParserNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Parser">
      <div className="d-flex flex-column node-form">
        <label className="node-label">Parse Type</label>
        <select className="node-select">
          <option>JSON</option>
          <option>Text</option>
          <option>CSV</option>
        </select>
      </div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </BaseNode>
  );
};

// these 5 nodes are added for the different types of node in the first part assignment !!