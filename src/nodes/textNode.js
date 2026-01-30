import { useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';
// text node supports multiple variables in input in the format of {{var_name}}
const VARIABLE_REGEX = /{{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*}}/g;

const extractVariables = (text) => {
  const vars = new Set();
  let match;
  while ((match = VARIABLE_REGEX.exec(text)) !== null) {
    vars.add(match[1]);
  }
  return Array.from(vars);
};

export const TextNode = ({ id, data }) => {
  const textareaRef = useRef(null);

  const updateNodeField = useStore((s) => s.updateNodeField);

  const text = data?.text || '';
  const variables = extractVariables(text);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + 'px';
    }
  }, [text]);

  return (
    <BaseNode id={id} title="Text">
      <div
        style={{
          minHeight: `${60 + variables.length * 24}px`,
        }}
      >

        {variables.map((variable, index) => (
          <Handle
            key={variable}
            type="target"
            position={Position.Left}
            id={`${id}-${variable}`}
            style={{ top: `${24 + index * 24}px` }}
          />
        ))}
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) =>
            updateNodeField(id, 'text', e.target.value)
          }
          className="node-input"
          placeholder="Type text with {{variables}}"
          rows={1}
          style={{ resize: 'none', width: '100%' }}
        />

        <Handle
          type="source"
          position={Position.Right}
          id={`${id}-output`}
        />
      </div>
    </BaseNode>
  );
};
