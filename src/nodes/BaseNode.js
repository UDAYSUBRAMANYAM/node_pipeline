import { memo } from 'react';
import { useStore } from '../store';
import '../styles/nodes.css';

export const BaseNode = memo(
  ({ id, title, children }) => {
    const deleteNode = useStore((state) => state.deleteNode);

    return (
      <div className="base-node">

        <div className="base-node__header d-flex align-items-center justify-content-between">
          <span className="base-node__title">{title}</span>

          <button
            className="base-node__delete btn btn-sm"
            onClick={() => deleteNode(id)}
            title="Delete node"
          >
            ✕
          </button>
        </div>


        <div className="base-node__body base-node__body--relative">
          {children}
        </div>
      </div>
    );
  }
);
// base node is added to reduce the code duplication for different types of nodes
