import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const name =
    data?.name || id.replace('customInput-', 'input_');

  return (
    <>
      <Handle
        id={`${id}-out`}
        type="source"
        position={Position.Right}
      />

      <BaseNode id={id} title="Input">
        <div className="d-flex flex-column gap-1">
          <label className="node-label">Name</label>

          <input
            className="node-input"
            value={name}
            onChange={(e) =>
              updateNodeField(id, 'name', e.target.value)
            }
            placeholder="input_1"
          />
        </div>
      </BaseNode>
    </>
  );
};
