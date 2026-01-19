import React, { useEffect } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  useNodesState, 
  useEdgesState, 
  MarkerType,
  Position
} from 'reactflow';
import 'reactflow/dist/style.css';
import dagre from 'dagre';

// --- НАСТРОЙКИ DAGRE ---
const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

// Функция расчета координат
const getLayoutedElements = (nodes, edges, direction = 'TB') => {
  // 'TB' = Top to Bottom (Сверху вниз)
  // 'LR' = Left to Right (Слева направо)
  const isHorizontal = direction === 'LR';
  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    // Указываем размеры узлов для расчетов (ширина 180 + отступы)
    dagreGraph.setNode(node.id, { width: 200, height: 80 });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    
    // Меняем точки подключения стрелок в зависимости от ориентации
    // Если вертикально: вход сверху (Top), выход снизу (Bottom)
    node.targetPosition = isHorizontal ? Position.Left : Position.Top;
    node.sourcePosition = isHorizontal ? Position.Right : Position.Bottom;

    // Центрируем узлы
    node.position = {
      x: nodeWithPosition.x - 100, // половина ширины
      y: nodeWithPosition.y - 40   // половина высоты
    };

    return node;
  });

  return { nodes: layoutedNodes, edges };
};

export default function MindMap({ terms }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    if (terms.length === 0) return;

    // 1. Создаем узлы
    const rawNodes = terms.map((t) => ({
      id: t.id.toString(),
      data: { label: t.word },
      position: { x: 0, y: 0 },
      style: { 
          border: '1px solid #555', 
          borderRadius: '8px', 
          padding: '10px', 
          background: '#fff', 
          width: 180,              
          fontSize: '12px',        
          textAlign: 'center',
          boxShadow: '2px 2px 5px rgba(0,0,0,0.1)'
      },
    }));

    // 2. Создаем связи
    const findId = (word) => {
      const t = terms.find(term => term.word === word);
      return t ? t.id.toString() : null;
    };

    // СПИСОК СВЯЗЕЙ (Тот же, что и раньше)
    const connections = [
        // Архитектура
        { from: "Микросервисная архитектура", to: "Монолит", label: "заменяет" },
        { from: "Микросервисная архитектура", to: "Контейнеризация", label: "требует" },
        
        // Сравнение
        { from: "Контейнеризация", to: "Виртуальная машина", label: "легче чем" },
        { from: "Контейнеризация", to: "Bare-metal", label: "гибче чем" },
        { from: "Контейнеризация", to: "Общее ядро ОС", label: "использует" },
        { from: "Контейнеризация", to: "Изоляция", label: "обеспечивает" },
        { from: "Контейнеризация", to: "Воспроизводимость", label: "гарантирует" },
        { from: "Контейнеризация", to: "Версионирование", label: "поддерживает" },

        // Оркестрация
        { from: "Контейнеризация", to: "Оркестратор", label: "управляется" },
        { from: "Оркестратор", to: "Kubernetes", label: "пример" },
        { from: "Оркестратор", to: "Docker Swarm", label: "пример" },
        { from: "Оркестратор", to: "OpenShift", label: "пример" },
        { from: "Оркестратор", to: "Управление секретами", label: "реализует" },
        { from: "Оркестратор", to: "Балансировка нагрузки", label: "реализует" },

        // Масштабируемость
        { from: "Оркестратор", to: "Масштабируемость", label: "автоматизирует" },
        { from: "Масштабируемость", to: "Автомасштабирование", label: "включает" },
        { from: "Масштабируемость", to: "Горизонтальное масштабирование", label: "тип" },
        { from: "Масштабируемость", to: "Плотность размещения", label: "повышает" },
        { from: "Масштабируемость", to: "Устойчивость", label: "обеспечивает" },

        // DORA
        { from: "Микросервисная архитектура", to: "Эффективность развертывания", label: "влияет на" },
        { from: "Эффективность развертывания", to: "CI/CD", label: "основа" },
        { from: "CI/CD", to: "DORA Metrics", label: "измеряется" },
        { from: "DORA Metrics", to: "Lead Time", label: "метрика" },
        { from: "DORA Metrics", to: "Deployment Frequency", label: "метрика" },
        { from: "DORA Metrics", to: "Change Failure Rate", label: "метрика" },
        { from: "DORA Metrics", to: "MTTR", label: "метрика" },
        
        // Влияния
        { from: "Контейнеризация", to: "Скорость запуска", label: "увеличивает" },
        { from: "Скорость запуска", to: "Deployment Frequency", label: "улучшает" },
        { from: "Единообразие окружений", to: "Change Failure Rate", label: "снижает" },
        { from: "Воспроизводимость", to: "MTTR", label: "уменьшает" },
    ];

    const rawEdges = [];
    connections.forEach((conn, index) => {
      const source = findId(conn.from);
      const target = findId(conn.to);
      if (source && target) {
        rawEdges.push({
          id: `e-${index}`,
          source,
          target,
          label: conn.label,
          type: 'smoothstep',
          animated: true,
          style: { stroke: '#b1b1b7' },
          labelStyle: { fill: '#000', fontWeight: 600, fontSize: 10 },
          labelBgStyle: { fill: '#fff', fillOpacity: 0.8 },
          markerEnd: { type: MarkerType.ArrowClosed, color: '#b1b1b7' },
        });
      }
    });

    // 3. РАСЧЕТ КООРДИНАТ
    // Здесь передаем 'TB' (Top-Bottom)
    const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
      rawNodes,
      rawEdges,
      'TB' // <--- ВОТ ЗДЕСЬ ИЗМЕНЕНИЕ
    );

    setNodes(layoutedNodes);
    setEdges(layoutedEdges);
  }, [terms, setNodes, setEdges]);

  return (
    <div style={{ height: '85vh', border: '1px solid #ccc', background: '#f8f9fa' }}>
      <ReactFlow 
        nodes={nodes} 
        edges={edges} 
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        attributionPosition="bottom-right"
      >
        <Background color="#aaa" gap={20} />
        <Controls />
      </ReactFlow>
    </div>
  );
}