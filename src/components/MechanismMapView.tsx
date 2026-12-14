import React, { useMemo, useState } from 'react';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import type { ClusterId, Lang, LensCard } from '../types/lens';
import { I18N } from '../data/i18n';

export interface MechanismMapViewProps {
  lang: Lang;
  cardsMap: Record<string, LensCard>;
  currentCardId: string;
  exploredIds: string[];
  savedSparks: string[];
  onSelectCard: (id: string) => void;
}

interface NodePos {
  card: LensCard;
  x: number;
  y: number;
}

const CLUSTER_META: Record<
  ClusterId,
  { cx: number; cy: number; rx: number; ry: number; delay: string; labelX: number; labelY: number }
> = {
  noise: { cx: 190, cy: 140, rx: 155, ry: 100, delay: '0s', labelX: 58, labelY: 56 },
  gravity: { cx: 540, cy: 140, rx: 155, ry: 100, delay: '-1.1s', labelX: 408, labelY: 56 },
  emergence: { cx: 890, cy: 140, rx: 155, ry: 100, delay: '-2.2s', labelX: 758, labelY: 56 },
  tension: { cx: 190, cy: 390, rx: 155, ry: 100, delay: '-3.3s', labelX: 58, labelY: 306 },
  resilience: { cx: 540, cy: 390, rx: 155, ry: 100, delay: '-4.4s', labelX: 408, labelY: 306 },
  perception: { cx: 890, cy: 390, rx: 155, ry: 100, delay: '-5.5s', labelX: 758, labelY: 306 }
};

function truncateLabel(text: string, lang: Lang): string {
  const max = lang === 'zh' ? 9 : 16;
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

export const MechanismMapView: React.FC<MechanismMapViewProps> = ({
  lang,
  cardsMap,
  currentCardId,
  exploredIds,
  savedSparks,
  onSelectCard
}) => {
  const t = I18N[lang];
  const [previewId, setPreviewId] = useState<string>(currentCardId);

  const { nodeMap, nodes, filaments } = useMemo(() => {
    const allCards = Object.values(cardsMap);
    const byCluster: Record<ClusterId, LensCard[]> = {
      noise: [],
      gravity: [],
      tension: [],
      resilience: [],
      emergence: [],
      perception: []
    };

    for (const c of allCards) {
      byCluster[c.cluster]?.push(c);
    }

    const posMap: Record<string, NodePos> = {};
    const list: NodePos[] = [];

    (Object.keys(CLUSTER_META) as ClusterId[]).forEach((clusterId) => {
      const meta = CLUSTER_META[clusterId];
      const group = byCluster[clusterId];
      // Deterministic sort: origin first, then cross, then counter, then id
      const roleRank: Record<LensCard['role'], number> = { origin: 0, cross: 1, counter: 2 };
      group.sort((a, b) => roleRank[a.role] - roleRank[b.role] || a.id.localeCompare(b.id));

      const count = group.length;
      group.forEach((card, idx) => {
        let x = meta.cx;
        let y = meta.cy;
        if (count === 1) {
          x = meta.cx;
          y = meta.cy + 6;
        } else {
          // Place nodes along a balanced two-ring elliptical constellation inside the membrane
          const ring = idx < 5 ? 0 : 1;
          const ringItems = ring === 0 ? Math.min(count, 5) : count - 5;
          const ringIdx = ring === 0 ? idx : idx - 5;
          const angleOffset = ring === 0 ? -Math.PI / 2 : -Math.PI / 3;
          const angle = angleOffset + (ringIdx / Math.max(1, ringItems)) * Math.PI * 2;
          const scale = ring === 0 ? 0.56 : 0.82;
          x = Math.round(meta.cx + Math.cos(angle) * meta.rx * scale);
          y = Math.round(meta.cy + 8 + Math.sin(angle) * meta.ry * scale);
        }
        const node: NodePos = { card, x, y };
        posMap[card.id] = node;
        list.push(node);
      });
    });

    const edgeSet = new Set<string>();
    const edges: Array<{
      id: string;
      from: string;
      to: string;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      kind: 'origin' | 'cross' | 'counter';
    }> = [];

    const addEdge = (fromCard: LensCard, targetId: string | undefined, kind: 'origin' | 'cross' | 'counter') => {
      if (!targetId || targetId === fromCard.id) return;
      const a = posMap[fromCard.id];
      const b = posMap[targetId];
      if (!a || !b) return;
      const key = `${fromCard.id}->${targetId}:${kind}`;
      if (edgeSet.has(key)) return;
      edgeSet.add(key);
      edges.push({
        id: key,
        from: fromCard.id,
        to: targetId,
        x1: a.x,
        y1: a.y,
        x2: b.x,
        y2: b.y,
        kind
      });
    };

    for (const card of allCards) {
      addEdge(card, card.links.origin?.targetId, 'origin');
      for (const cr of card.links.cross ?? []) {
        addEdge(card, cr.targetId, 'cross');
      }
      addEdge(card, card.links.counter?.targetId, 'counter');
    }

    return { nodeMap: posMap, nodes: list, filaments: edges };
  }, [cardsMap]);

  const activePreviewCard = cardsMap[previewId] ?? cardsMap[currentCardId] ?? nodes[0]?.card;
  const activeFocusId = activePreviewCard?.id ?? currentCardId;

  const handleNodeTap = (cardId: string) => {
    if (previewId !== cardId) {
      setPreviewId(cardId);
      return;
    }
    onSelectCard(cardId);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-3">
      {/* Legend & Hint */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)] px-1">
        <div className="flex items-center gap-1.5 font-medium text-[var(--fg)]">
          <Compass className="w-4 h-4 text-[var(--primary)]" />
          <span>{t.map.hint}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--primary)] inline-block" />
            {t.map.legendLit}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border-2 border-[var(--muted)] bg-[var(--surface)] inline-block" />
            {t.map.legendUnlit}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full border-2 border-[var(--success)] inline-block" />
            {t.map.legendSaved}
          </span>
          <span className="inline-flex items-center gap-1 text-[var(--error)] font-semibold">
            × {t.map.legendAnti}
          </span>
        </div>
      </div>

      {/* Interactive Full-Canvas SVG */}
      <div className="w-full overflow-x-auto rounded-xl border lens-surface optical-dot-grid">
        <svg viewBox="0 0 1080 540" className="min-w-[760px] w-full h-auto block select-none">
          {/* Bio-membrane Clusters */}
          {(Object.keys(CLUSTER_META) as ClusterId[]).map((clusterId) => {
            const m = CLUSTER_META[clusterId];
            return (
              <g key={clusterId}>
                <ellipse
                  cx={m.cx}
                  cy={m.cy}
                  rx={m.rx}
                  ry={m.ry}
                  fill="var(--accent)"
                  fillOpacity="0.45"
                  stroke="var(--primary)"
                  strokeWidth="1.5"
                  className="bio-membrane"
                  style={{ animationDelay: m.delay }}
                />
                <text x={m.labelX} y={m.labelY} fontSize={13} fontWeight={600} fill="var(--primary)">
                  {t.clusters[clusterId]}
                </text>
              </g>
            );
          })}

          {/* Connecting Filaments */}
          <g>
            {filaments.map((edge) => {
              const isRelated = edge.from === activeFocusId || edge.to === activeFocusId;
              const stroke =
                edge.kind === 'counter'
                  ? 'var(--error)'
                  : isRelated
                    ? 'var(--primary)'
                    : 'var(--muted)';
              const opacity = isRelated ? 0.85 : 0.22;
              const width = isRelated ? 2 : 1.1;
              return (
                <line
                  key={edge.id}
                  x1={edge.x1}
                  y1={edge.y1}
                  x2={edge.x2}
                  y2={edge.y2}
                  stroke={stroke}
                  strokeOpacity={opacity}
                  strokeWidth={width}
                  strokeDasharray={edge.kind === 'cross' ? '5 3' : edge.kind === 'counter' ? '3 3' : undefined}
                />
              );
            })}
          </g>

          {/* Nodes */}
          <g>
            {nodes.map(({ card, x, y }) => {
              const isLit = exploredIds.includes(card.id);
              const isSaved = savedSparks.includes(card.id);
              const isCurrent = card.id === currentCardId;
              const isPreview = card.id === activeFocusId;
              const isCounter = card.role === 'counter';
              const r = isCurrent || isPreview ? 10 : 8;
              const label = truncateLabel(lang === 'zh' ? card.title_zh : card.title_en, lang);

              return (
                <g
                  key={card.id}
                  className="cursor-pointer"
                  onMouseEnter={() => setPreviewId(card.id)}
                  onClick={() => handleNodeTap(card.id)}
                >
                  {/* Saved Spark Halo */}
                  {isSaved && (
                    <circle
                      cx={x}
                      cy={y}
                      r={r + 5}
                      fill="none"
                      stroke="var(--success)"
                      strokeWidth="2"
                      strokeOpacity="0.9"
                    />
                  )}
                  {/* Preview/Current Highlight Ring */}
                  {(isPreview || isCurrent) && (
                    <circle
                      cx={x}
                      cy={y}
                      r={r + 9}
                      fill="none"
                      stroke={isCurrent ? 'var(--primary)' : 'var(--fg)'}
                      strokeWidth="1.5"
                      strokeDasharray={isCurrent ? undefined : '3 2'}
                      strokeOpacity="0.7"
                    />
                  )}
                  {/* Node Circle */}
                  <circle
                    cx={x}
                    cy={y}
                    r={r}
                    fill={
                      isLit
                        ? isCounter
                          ? 'var(--error)'
                          : 'var(--primary)'
                        : 'var(--surface)'
                    }
                    stroke={isCounter ? 'var(--error)' : isLit ? 'var(--primary)' : 'var(--muted)'}
                    strokeWidth={isLit ? 2 : 1.8}
                    strokeDasharray={!isLit ? '3 2' : undefined}
                  />
                  {/* Counter Red X Marker */}
                  {isCounter && (
                    <g
                      stroke={isLit ? '#ffffff' : 'var(--error)'}
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <line x1={x - 3.5} y1={y - 3.5} x2={x + 3.5} y2={y + 3.5} />
                      <line x1={x + 3.5} y1={y - 3.5} x2={x - 3.5} y2={y + 3.5} />
                    </g>
                  )}
                  {/* Minimum 12px Node Label */}
                  <text
                    x={x}
                    y={y + r + 15}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={isPreview || isCurrent ? 600 : 400}
                    fill={isPreview || isCurrent ? 'var(--fg)' : 'var(--muted)'}
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Preview HUD */}
      {activePreviewCard && (
        <div className="lens-surface border rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--accent)] text-[var(--primary)]">
                {t.clusters[activePreviewCard.cluster]}
              </span>
              <span className="px-2 py-0.5 rounded-md text-xs lens-pill text-[var(--muted)] border">
                {t.domains[activePreviewCard.domain] ?? activePreviewCard.domain}
              </span>
              {activePreviewCard.role === 'counter' && (
                <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--error)] text-white">
                  {t.whyHead.counter}
                </span>
              )}
              {savedSparks.includes(activePreviewCard.id) && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium text-[var(--success)] lens-pill border border-[var(--success)]">
                  <Sparkles className="w-3 h-3" />
                  {t.saved}
                </span>
              )}
            </div>
            <h3 className="text-base font-semibold text-[var(--fg)]">
              {lang === 'zh' ? activePreviewCard.title_zh : activePreviewCard.title_en}
            </h3>
            <p className="text-xs text-[var(--muted)] line-clamp-2 leading-relaxed">
              {lang === 'zh' ? activePreviewCard.body_zh : activePreviewCard.body_en}
            </p>
            {/* Quick link pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {activePreviewCard.links.origin?.targetId && nodeMap[activePreviewCard.links.origin.targetId] && (
                <button
                  type="button"
                  onClick={() => setPreviewId(activePreviewCard.links.origin.targetId)}
                  className="px-2 py-1 rounded-md text-xs lens-pill border text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  ↓ {lang === 'zh' ? cardsMap[activePreviewCard.links.origin.targetId].title_zh : cardsMap[activePreviewCard.links.origin.targetId].title_en}
                </button>
              )}
              {activePreviewCard.links.cross?.[0]?.targetId && nodeMap[activePreviewCard.links.cross[0].targetId] && (
                <button
                  type="button"
                  onClick={() => setPreviewId(activePreviewCard.links.cross[0].targetId)}
                  className="px-2 py-1 rounded-md text-xs lens-pill border text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  → {lang === 'zh' ? cardsMap[activePreviewCard.links.cross[0].targetId].title_zh : cardsMap[activePreviewCard.links.cross[0].targetId].title_en}
                </button>
              )}
              {activePreviewCard.links.counter?.targetId && nodeMap[activePreviewCard.links.counter.targetId] && (
                <button
                  type="button"
                  onClick={() => setPreviewId(activePreviewCard.links.counter.targetId)}
                  className="px-2 py-1 rounded-md text-xs lens-pill border border-[var(--error)] text-[var(--error)] cursor-pointer"
                >
                  ⇄ {lang === 'zh' ? cardsMap[activePreviewCard.links.counter.targetId].title_zh : cardsMap[activePreviewCard.links.counter.targetId].title_en}
                </button>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectCard(activePreviewCard.id)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] hover:opacity-95 shrink-0 cursor-pointer"
          >
            <span>{t.sparks.resume}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
