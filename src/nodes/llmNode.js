import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id }) => {
  return (
    <BaseNode id={id} title="LLM">
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-system`}
        style={{ top: '35%' }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{ top: '65%' }}
      />

      <div className="node-muted-text">
        Large Language Model
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
      />
    </BaseNode>
  );
};
