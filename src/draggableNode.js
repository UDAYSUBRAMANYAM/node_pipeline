export const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType: type })
    );
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="toolbar-item"
      draggable
      onDragStart={onDragStart}
    >
      <i className={`bi ${icon} toolbar-icon`} />
      <span className="toolbar-label">{label}</span>
    </div>
  );
};
