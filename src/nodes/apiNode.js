import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const APINode = ({ id }) => {
  return (
    <BaseNode id={id} title="API Call">
      <div className="d-flex flex-column node-form">
        <label className="node-label">Endpoint</label>
        <input className="node-input" placeholder="https://api.example.com" />

        <label className="node-label">Method</label>
        <select className="node-select">
          <option>GET</option>
          <option>POST</option>
        </select>
      </div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </BaseNode>
  );
};
