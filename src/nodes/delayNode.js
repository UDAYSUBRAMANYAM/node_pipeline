import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const DelayNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Delay">
      <div className="d-flex flex-column node-form">
        <label className="node-label">Delay (ms)</label>
        <input className="node-input" type="number" placeholder="1000" />
      </div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </BaseNode>
  );
};
