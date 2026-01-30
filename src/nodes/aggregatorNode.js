import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const AggregatorNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Aggregator">
      <div className="node-muted-text">
        Merges multiple inputs
      </div>

      <Handle type="target" position={Position.Left} />
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Right} />
    </BaseNode>
  );
};
