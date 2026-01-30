export async function executePipeline(order, nodes) {
  const nodeMap = {};
  nodes.forEach(n => nodeMap[n.id] = n);

  const results = {};

  for (const nodeId of order) {
    const node = nodeMap[nodeId];

    // simulate execution
    await new Promise(res => setTimeout(res, 500));

    results[nodeId] = {
      status: 'success',
      output: node.data || null,
    };
  }

  return results;
}
