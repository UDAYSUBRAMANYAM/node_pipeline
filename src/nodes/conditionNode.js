import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id }) => {
  return (
    <BaseNode id={id} title="Condition">
      <div className="node-muted-text">
        Routes flow based on condition
      </div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} id="true" />
      <Handle type="source" position={Position.Bottom} id="false" />
    </BaseNode>
  );
};
