import { DraggableNode } from './draggableNode';
import { useState } from 'react';
import './styles/toolbar.css';

export const PipelineToolbar = () => {
    const [open, setOpen] = useState(true);
  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <div className="toolbar-title">Inputs</div>
        <div className="toolbar-row">
          <DraggableNode
            type="customInput"
            label="Input"
            icon="bi-box-arrow-in-right"
          />
          <DraggableNode
            type="text"
            label="Text"
            icon="bi-fonts"
          />
        </div>
      </div>

      <div className="toolbar-section">
        <div className="toolbar-title">Processing</div>
        <div className="toolbar-row">
          <DraggableNode type="llm" label="LLM" icon="bi-cpu" />
          <DraggableNode type="api" label="API" icon="bi-globe" />
          <DraggableNode type="parser" label="Parser" icon="bi-braces" />
          <DraggableNode type="delay" label="Delay" icon="bi-clock" />
        </div>
      </div>

      <div className="toolbar-section">
        <div className="toolbar-title">Outputs</div>
        <div className="toolbar-row">
          <DraggableNode
            type="customOutput"
            label="Output"
            icon="bi-box-arrow-right"
          />
          <DraggableNode
            type="aggregator"
            label="Merge"
            icon="bi-diagram-3"
          />
        </div>
      </div>
    </div>
  );
};


// every component is styled using bootstrap and custom