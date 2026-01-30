export function topoSort(nodes, edges) {
  const adj = {};
  const indegree = {};

  nodes.forEach(n => {
    adj[n.id] = [];
    indegree[n.id] = 0;
  });

  edges.forEach(e => {
    adj[e.source].push(e.target);
    indegree[e.target]++;
  });

  const queue = [];
  Object.keys(indegree).forEach(id => {
    if (indegree[id] === 0) queue.push(id);
  });

  const order = [];
  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    adj[node].forEach(nei => {
      indegree[nei]--;
      if (indegree[nei] === 0) queue.push(nei);
    });
  }

  return order;
}
