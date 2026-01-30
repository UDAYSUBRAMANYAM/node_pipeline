import { useStore } from './store';
import { isDAG } from './engine/dagValidator';
import { topoSort } from './engine/topoSort';
import { executePipeline } from './engine/executor';

export const SubmitButton = () => {
  const nodes = useStore(s => s.nodes);
  const edges = useStore(s => s.edges);

  const handleRun = async () => {
    if (!isDAG(nodes, edges)) {
      alert('Invalid pipeline: Cycle detected');
      return;
    }

    const order = topoSort(nodes, edges);
    const results = await executePipeline(order, nodes);

    alert(
      `Pipeline executed successfully\n\nExecution Order:\n${order.join(' → ')}`
    );

    console.log('Execution Results:', results);
  };

  return (
    <button className="submit-btn" onClick={handleRun}>
      Run Pipeline
    </button>
  );
};
