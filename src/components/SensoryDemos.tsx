import React, { useEffect, useRef, useState } from 'react';
import { ImageOff, Play, Square, Volume2 } from 'lucide-react';
import type { Lang, LensCard, ThemeMode } from '../types/lens';
import { I18N } from '../data/i18n';
import type { AudioDemoKey } from '../services/audioEngine';

export interface SensoryDemosProps {
  card: LensCard;
  lang: Lang;
  theme: ThemeMode;
  grainLevel: number;
  onGrainChange: (v: number) => void;
  bridgeLoad: number;
  onBridgeLoadChange: (v: number) => void;
  slimeStage: number;
  onSlimeStageChange: (s: number) => void;
  activeAudio: string | null;
  onPlayDemo: (k: AudioDemoKey) => void;
  onPlayLocalAudio: (id: string, url: string) => void;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function formatDuration(sec?: number): string {
  if (typeof sec !== 'number' || !Number.isFinite(sec) || sec <= 0) return '';
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function renderDiagram(diagram: NonNullable<LensCard['diagram']>, lang: Lang) {
  const zh = lang === 'zh';

  switch (diagram) {
    case 'crayfish':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-auto block" role="img" aria-label="Stochastic resonance threshold diagram">
          <line x1="20" y1="54" x2="400" y2="54" stroke="var(--error)" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="24" y="46" fontSize={12} fill="var(--error)">
            {zh ? '神经触发阈值 Threshold' : 'Firing Threshold'}
          </text>
          {/* Sub-threshold signal */}
          <path
            d="M 20 105 Q 65 76, 110 105 T 200 105"
            fill="none"
            stroke="var(--muted)"
            strokeWidth="2"
          />
          <text x="24" y="132" fontSize={12} fill="var(--muted)">
            {zh ? '微弱信号（未达阈值）' : 'Weak signal alone'}
          </text>
          {/* Signal + noise crossing threshold */}
          <path
            d="M 215 104 L 230 90 L 242 108 L 256 42 L 268 95 L 284 78 L 298 112 L 315 38 L 328 96 L 346 46 L 362 102 L 380 86 L 398 104"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="256" cy="42" r="4" fill="var(--primary)" />
          <circle cx="315" cy="38" r="4" fill="var(--primary)" />
          <circle cx="346" cy="46" r="4" fill="var(--primary)" />
          <text x="220" y="132" fontSize={12} fill="var(--primary)">
            {zh ? '+微噪抬升 → 触发脉冲' : '+Noise lifts peaks → Fires'}
          </text>
        </svg>
      );

    case 'bird_claw':
      return (
        <svg viewBox="0 0 420 155" className="w-full h-auto block" role="img" aria-label="Bird perching tendon self-lock diagram">
          {/* Branch */}
          <circle cx="235" cy="112" r="18" fill="var(--accent)" stroke="var(--border)" strokeWidth="2" />
          {/* Leg bones */}
          <line x1="145" y1="28" x2="215" y2="62" stroke="var(--fg)" strokeWidth="5" strokeLinecap="round" />
          <line x1="215" y1="62" x2="235" y2="96" stroke="var(--fg)" strokeWidth="5" strokeLinecap="round" />
          {/* Tendon routing behind ankle */}
          <path
            d="M 150 22 L 222 58 Q 230 64, 241 94 Q 260 105, 250 126 Q 235 136, 218 122"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2.5"
            strokeDasharray="4 2"
          />
          {/* Weight arrow */}
          <line x1="120" y1="24" x2="120" y2="70" stroke="var(--error)" strokeWidth="2.5" />
          <polygon points="114,66 126,66 120,76" fill="var(--error)" />
          <text x="22" y="48" fontSize={12} fill="var(--error)">
            {zh ? '体重自然下压' : 'Body weight'}
          </text>
          <text x="242" y="54" fontSize={12} fill="var(--primary)">
            {zh ? '肌腱绕过踝关节' : 'Tendon around ankle'}
          </text>
          <text x="262" y="124" fontSize={12} fill="var(--fg)">
            {zh ? '爪指被动锁紧树枝' : 'Claws lock automatically'}
          </text>
        </svg>
      );

    case 'hitchcock_bomb':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-auto block" role="img" aria-label="Hitchcock bomb suspense vs surprise curve">
          {/* Axes */}
          <line x1="30" y1="120" x2="395" y2="120" stroke="var(--border)" strokeWidth="1.5" />
          {/* Surprise line */}
          <path d="M 35 110 L 340 110 L 352 38 L 368 112" fill="none" stroke="var(--muted)" strokeWidth="2" strokeDasharray="4 3" />
          {/* Suspense curve */}
          <path d="M 35 106 Q 160 88, 260 52 T 370 28" fill="none" stroke="var(--primary)" strokeWidth="2.8" />
          <circle cx="52" cy="102" r="5" fill="var(--error)" />
          <text x="42" y="88" fontSize={12} fill="var(--error)">
            {zh ? '00:00 亮出桌下炸弹' : 't=0: Bomb shown'}
          </text>
          <text x="155" y="42" fontSize={12} fill="var(--primary)">
            {zh ? '悬念：持续积聚张力' : 'Suspense: rising tension'}
          </text>
          <text x="235" y="138" fontSize={12} fill="var(--muted)">
            {zh ? '虚线=仅结尾惊吓 15 秒' : 'Dashed=15s surprise only'}
          </text>
        </svg>
      );

    case 'ryoanji_stone':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-auto block" role="img" aria-label="Ryoan-ji 15 stones sightline occlusion">
          <rect x="24" y="20" width="372" height="106" rx="6" fill="var(--content)" stroke="var(--border)" strokeWidth="1.5" />
          {/* Sightline cone */}
          <polygon points="48,118 285,36 330,68" fill="var(--primary)" fillOpacity="0.14" />
          <circle cx="48" cy="118" r="5" fill="var(--primary)" />
          <text x="58" y="118" fontSize={12} fill="var(--primary)">
            {zh ? '观景廊道视角' : 'Veranda viewpoint'}
          </text>
          {/* Stone clusters (14 visible + 1 occluded) */}
          <circle cx="145" cy="60" r="7" fill="var(--fg)" />
          <circle cx="162" cy="54" r="5" fill="var(--fg)" />
          <circle cx="220" cy="48" r="8" fill="var(--fg)" />
          <circle cx="242" cy="56" r="5" fill="var(--fg)" />
          <circle cx="268" cy="44" r="6" fill="var(--fg)" />
          <circle cx="255" cy="70" r="10" fill="var(--fg)" />
          {/* Hidden 15th stone behind large stone */}
          <circle cx="298" cy="53" r="6" fill="none" stroke="var(--error)" strokeWidth="2" strokeDasharray="3 2" />
          <text x="24" y="143" fontSize={12} fill="var(--muted)">
            {zh ? '15 块石布局：任一点总有 1 块被前石遮挡' : '15 stones: 1 always occluded from any angle'}
          </text>
          <text x="285" y="34" fontSize={12} fill="var(--error)">
            {zh ? '第15石(隐)' : '15th (hidden)'}
          </text>
        </svg>
      );

    case 'tcp_routing':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-auto block" role="img" aria-label="Mesh rerouting around severed primary link">
          {/* Alternate paths */}
          <path d="M 55 75 L 155 32 L 265 32 L 365 75" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
          <path d="M 55 75 L 155 118 L 265 118 L 365 75" fill="none" stroke="var(--primary)" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Broken direct line */}
          <line x1="55" y1="75" x2="365" y2="75" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="202" y1="67" x2="218" y2="83" stroke="var(--error)" strokeWidth="3" />
          <line x1="218" y1="67" x2="202" y2="83" stroke="var(--error)" strokeWidth="3" />
          {/* Nodes */}
          {[
            [55, 75],
            [155, 32],
            [265, 32],
            [155, 118],
            [265, 118],
            [365, 75]
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="7" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2.5" />
          ))}
          <text x="155" y="96" fontSize={12} fill="var(--error)">
            {zh ? '主干断开 ×' : 'Primary cut ×'}
          </text>
          <text x="135" y="20" fontSize={12} fill="var(--primary)">
            {zh ? '多路径冗余自适应绕行' : 'Redundant paths reroute'}
          </text>
        </svg>
      );

    case 'flying_buttress':
      return (
        <svg viewBox="0 0 420 155" className="w-full h-auto block" role="img" aria-label="Flying buttress redirecting outward thrust">
          {/* Nave wall */}
          <rect x="95" y="25" width="26" height="110" fill="var(--accent)" stroke="var(--fg)" strokeWidth="1.8" />
          {/* Outer pier */}
          <rect x="285" y="45" width="38" height="90" fill="var(--accent)" stroke="var(--fg)" strokeWidth="1.8" />
          {/* Flying arch */}
          <path d="M 121 48 Q 205 56, 285 88" fill="none" stroke="var(--primary)" strokeWidth="7" strokeLinecap="round" />
          {/* Thrust arrows */}
          <line x1="125" y1="42" x2="175" y2="42" stroke="var(--error)" strokeWidth="2.5" />
          <polygon points="172,37 172,47 182,42" fill="var(--error)" />
          <line x1="304" y1="86" x2="304" y2="128" stroke="var(--primary)" strokeWidth="2.5" />
          <polygon points="298,124 310,124 304,134" fill="var(--primary)" />
          <text x="145" y="30" fontSize={12} fill="var(--error)">
            {zh ? '穹顶侧推力' : 'Outward thrust'}
          </text>
          <text x="145" y="102" fontSize={12} fill="var(--primary)">
            {zh ? '飞扶壁斜向导力' : 'Flying arch channels load'}
          </text>
          <text x="262" y="148" fontSize={12} fill="var(--fg)">
            {zh ? '重墩落地' : 'Grounded in pier'}
          </text>
        </svg>
      );
  }
}

export const SensoryDemos: React.FC<SensoryDemosProps> = ({
  card,
  lang,
  theme,
  grainLevel,
  onGrainChange,
  bridgeLoad,
  onBridgeLoadChange,
  slimeStage,
  onSlimeStageChange,
  activeAudio,
  onPlayDemo,
  onPlayLocalAudio
}) => {
  const t = I18N[lang];
  const imgSrc = card.imageDataUrl || card.remoteImageUrl || null;
  const [imgError, setImgError] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingGrainRef = useRef(false);
  const bridgeDragRef = useRef<{ active: boolean; startY: number; startLoad: number }>({
    active: false,
    startY: 0,
    startLoad: 0
  });

  useEffect(() => {
    setImgError(false);
  }, [card.id, imgSrc]);

  useEffect(() => {
    if (card.canvasDemo !== 'grain') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;
    const amp = clamp(grainLevel / 100, 0, 1) * 0.24;
    const isDark = theme === 'dark';

    const lowRgb = isDark ? [13, 19, 23] : [22, 42, 48];
    const highRgb = isDark ? [122, 209, 220] : [241, 245, 243];

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const grad = x / Math.max(1, w - 1);
        // Deterministic triangular dither noise per pixel for zero-flicker crispness
        const h1 = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        const h2 = Math.sin(x * 39.346 + y * 11.135) * 24634.6345;
        const n1 = h1 - Math.floor(h1);
        const n2 = h2 - Math.floor(h2);
        const triNoise = (n1 + n2 - 1) * amp;

        const q = Math.round(clamp(grad + triNoise, 0, 1) * 8) / 8;
        const idx = (y * w + x) * 4;
        data[idx] = Math.round(lowRgb[0] + (highRgb[0] - lowRgb[0]) * q);
        data[idx + 1] = Math.round(lowRgb[1] + (highRgb[1] - lowRgb[1]) * q);
        data[idx + 2] = Math.round(lowRgb[2] + (highRgb[2] - lowRgb[2]) * q);
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }, [card.canvasDemo, grainLevel, theme]);

  const hasMedia = Boolean(imgSrc) || Boolean(card.swatches?.length);
  const hasWaveform = Boolean(card.waveform?.length) || Boolean(card.localAudioUrl);
  const hasAny =
    hasMedia ||
    hasWaveform ||
    Boolean(card.diagram) ||
    card.canvasDemo === 'grain' ||
    Boolean(card.bridgeDemo) ||
    Boolean(card.slimeDemo) ||
    Boolean(card.audioDemo);

  if (!hasAny) return null;

  const updateGrainFromClientX = (clientX: number, target: HTMLCanvasElement) => {
    const rect = target.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    onGrainChange(Math.round(ratio * 100));
  };

  const renderAudioButtons = () => {
    if (!card.audioDemo) return null;
    const pairs: Record<NonNullable<LensCard['audioDemo']>, Array<{ key: AudioDemoKey; label: string }>> = {
      dither: [
        { key: 'dither_harsh', label: t.demos.ditherHarsh },
        { key: 'dither_smooth', label: t.demos.ditherSmooth }
      ],
      midi: [
        { key: 'midi_dead', label: t.demos.midiDead },
        { key: 'midi_human', label: t.demos.midiHuman }
      ],
      dom7: [
        { key: 'dom7_hang', label: t.demos.dom7Hang },
        { key: 'dom7_resolve', label: t.demos.dom7Resolve }
      ]
    };

    const items = pairs[card.audioDemo];
    return (
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isPlaying = activeAudio === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onPlayDemo(item.key)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isPlaying
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
              }`}
            >
              {isPlaying ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isPlaying ? t.demos.stopAudio : item.label}</span>
            </button>
          );
        })}
      </div>
    );
  };

  const bridgeRatio = clamp(bridgeLoad / 100, 0, 1);
  const bridgeDrop = bridgeRatio * 10;
  const bridgeGap = (1 - bridgeRatio) * 5;
  const isLocked = bridgeLoad >= 45;

  const isLocalPlaying = activeAudio === card.id || activeAudio === `local:${card.id}`;

  return (
    <div className="space-y-3 my-3">
      {/* Image + Swatches */}
      {hasMedia && (
        <div className="space-y-2">
          {imgSrc && !imgError && (
            <img
              src={imgSrc}
              alt={lang === 'zh' ? card.title_zh : card.title_en}
              onError={() => setImgError(true)}
              loading="lazy"
              className="w-full max-h-60 object-cover rounded-lg border border-[var(--border)] bg-[var(--content)]"
            />
          )}
          {imgSrc && imgError && (
            <div className="flex items-center gap-2 rounded-lg border lens-inset px-3 py-4 text-xs text-[var(--muted)]">
              <ImageOff className="w-4 h-4 shrink-0" />
              <span>{lang === 'zh' ? '图片暂不可加载（离线或外链受限）' : 'Image unavailable offline'}</span>
            </div>
          )}
          {card.swatches && card.swatches.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {card.swatches.map((hex, i) => (
                <div key={`${hex}-${i}`} className="inline-flex items-center gap-1.5 lens-pill border rounded-md px-2 py-1">
                  <span
                    className="w-4 h-4 rounded-sm border border-[var(--border)] shrink-0"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="text-xs mono-num text-[var(--muted)]">{hex}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Local Waveform + Audio Player */}
      {hasWaveform && (
        <div className="rounded-lg border lens-inset p-3 space-y-2">
          {card.waveform && card.waveform.length > 0 && (
            <div className="flex items-end gap-1 h-12" aria-hidden="true">
              {card.waveform.map((amp, i) => {
                const pct = clamp(Math.round(amp * 100), 12, 100);
                return (
                  <span
                    key={i}
                    className={`flex-1 rounded-full transition-colors ${
                      isLocalPlaying ? 'bg-[var(--primary)]' : 'bg-[var(--muted)] opacity-60'
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                );
              })}
            </div>
          )}
          {card.localAudioUrl && (
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onPlayLocalAudio(card.id, card.localAudioUrl!)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                  isLocalPlaying
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                    : 'lens-pill text-[var(--fg)] hover:border-[var(--primary)]'
                }`}
              >
                {isLocalPlaying ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isLocalPlaying ? t.demos.stopAudio : t.demos.playLocalAudio}</span>
              </button>
              {card.durationSec ? (
                <span className="text-xs mono-num text-[var(--muted)]">{formatDuration(card.durationSec)}</span>
              ) : null}
            </div>
          )}
        </div>
      )}

      {/* Mechanism SVG Diagram */}
      {card.diagram && (
        <div className="rounded-lg border lens-inset p-2.5">
          {renderDiagram(card.diagram, lang)}
        </div>
      )}

      {/* Interactive 9-step Quantized Grain Canvas */}
      {card.canvasDemo === 'grain' && (
        <div className="rounded-lg border lens-inset p-3 space-y-2">
          <canvas
            ref={canvasRef}
            width={360}
            height={78}
            className="w-full h-20 rounded-md border border-[var(--border)] touch-none cursor-ew-resize select-none block"
            onPointerDown={(e) => {
              draggingGrainRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updateGrainFromClientX(e.clientX, e.currentTarget);
            }}
            onPointerMove={(e) => {
              if (!draggingGrainRef.current) return;
              updateGrainFromClientX(e.clientX, e.currentTarget);
            }}
            onPointerUp={(e) => {
              draggingGrainRef.current = false;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
            onPointerCancel={() => {
              draggingGrainRef.current = false;
            }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[var(--fg)]">
              {t.demos.grainLabel}:{' '}
              <span className="mono-num text-[var(--primary)]">
                {grainLevel <= 0 ? t.demos.grainRaw : `${grainLevel.toFixed(1)}%`}
              </span>
            </span>
            <span className="text-[var(--muted)]">{t.demos.grainDragHint}</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={grainLevel}
            aria-label={t.demos.grainLabel}
            onChange={(e) => onGrainChange(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
        </div>
      )}

      {/* Interactive Da Vinci Self-Locking Bridge SVG */}
      {card.bridgeDemo && (
        <div className="rounded-lg border lens-inset p-3 space-y-2">
          <svg
            viewBox="0 0 420 165"
            className="w-full h-auto block touch-none cursor-ns-resize select-none"
            role="img"
            aria-label={t.demos.bridgeLoadLabel}
            onPointerDown={(e) => {
              bridgeDragRef.current = {
                active: true,
                startY: e.clientY,
                startLoad: bridgeLoad
              };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!bridgeDragRef.current.active) return;
              const deltaY = e.clientY - bridgeDragRef.current.startY;
              onBridgeLoadChange(Math.round(clamp(bridgeDragRef.current.startLoad + deltaY * 0.75, 0, 100)));
            }}
            onPointerUp={(e) => {
              bridgeDragRef.current.active = false;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
            onPointerCancel={() => {
              bridgeDragRef.current.active = false;
            }}
          >
            {/* Ground & Abutments */}
            <line x1="20" y1="140" x2="400" y2="140" stroke="var(--border)" strokeWidth="2" />
            <rect x="35" y="122" width="24" height="18" rx="3" fill="var(--muted)" fillOpacity="0.35" />
            <rect x="361" y="122" width="24" height="18" rx="3" fill="var(--muted)" fillOpacity="0.35" />

            {/* Downward load arrow */}
            <line
              x1="210"
              y1="14"
              x2="210"
              y2={42 + bridgeRatio * 14}
              stroke={isLocked ? 'var(--primary)' : 'var(--error)'}
              strokeWidth={2 + bridgeRatio * 3.5}
              strokeLinecap="round"
            />
            <polygon
              points={`202,${38 + bridgeRatio * 14} 218,${38 + bridgeRatio * 14} 210,${48 + bridgeRatio * 14}`}
              fill={isLocked ? 'var(--primary)' : 'var(--error)'}
            />

            {/* Interlocking longitudinal beams */}
            <line
              x1="48"
              y1={124}
              x2="178"
              y2={74 + bridgeDrop - bridgeGap}
              stroke={isLocked ? 'var(--primary)' : 'var(--fg)'}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <line
              x1="372"
              y1={124}
              x2="242"
              y2={74 + bridgeDrop - bridgeGap}
              stroke={isLocked ? 'var(--primary)' : 'var(--fg)'}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <line
              x1="128"
              y1={98 + bridgeDrop * 0.5}
              x2="292"
              y2={98 + bridgeDrop * 0.5}
              stroke={isLocked ? 'var(--success)' : 'var(--fg)'}
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* Transverse locking pins */}
            <circle cx="145" cy={92 + bridgeDrop * 0.45} r="6.5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2.5" />
            <circle cx="210" cy={78 + bridgeDrop * 0.75} r="6.5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2.5" />
            <circle cx="275" cy={92 + bridgeDrop * 0.45} r="6.5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2.5" />

            <text x="20" y="26" fontSize={12} fill="var(--fg)" className="mono-num">
              {Math.round(bridgeLoad)}%
            </text>
            <text x="255" y="26" fontSize={12} fill={isLocked ? 'var(--success)' : 'var(--muted)'}>
              {isLocked ? t.demos.bridgeTight : t.demos.bridgeLoose}
            </text>
          </svg>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[var(--fg)]">{t.demos.bridgeLoadLabel}</span>
            <span className="text-[var(--muted)]">{t.demos.bridgeDragHint}</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={bridgeLoad}
            aria-label={t.demos.bridgeLoadLabel}
            onChange={(e) => onBridgeLoadChange(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
        </div>
      )}

      {/* Interactive 3-Stage Slime Mold Network */}
      {card.slimeDemo && (
        <div className="rounded-lg border lens-inset p-3 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {t.demos.slimeStages.map((stageLabel, idx) => {
              const active = slimeStage === idx;
              return (
                <button
                  key={stageLabel}
                  type="button"
                  onClick={() => onSlimeStageChange(idx)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                      : 'lens-pill text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {stageLabel}
                </button>
              );
            })}
          </div>
          <svg viewBox="0 0 420 150" className="w-full h-auto block" role="img" aria-label="Physarum slime network pruning stages">
            {/* Stage 0: exploratory fine web */}
            {slimeStage === 0 && (
              <g stroke="var(--muted)" strokeWidth="1.2" strokeOpacity="0.6">
                <line x1="210" y1="75" x2="72" y2="38" />
                <line x1="210" y1="75" x2="112" y2="118" />
                <line x1="210" y1="75" x2="328" y2="36" />
                <line x1="210" y1="75" x2="355" y2="108" />
                <line x1="210" y1="75" x2="215" y2="24" />
                <line x1="72" y1="38" x2="112" y2="118" />
                <line x1="72" y1="38" x2="215" y2="24" />
                <line x1="215" y1="24" x2="328" y2="36" />
                <line x1="328" y1="36" x2="355" y2="108" />
                <line x1="112" y1="118" x2="355" y2="108" />
                <line x1="145" y1="55" x2="275" y2="95" />
                <line x1="145" y1="95" x2="280" y2="50" />
              </g>
            )}
            {/* Stage 1: flow reinforces main paths, weak lines fade */}
            {slimeStage === 1 && (
              <g>
                <g stroke="var(--muted)" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 3">
                  <line x1="72" y1="38" x2="215" y2="24" />
                  <line x1="112" y1="118" x2="355" y2="108" />
                  <line x1="215" y1="24" x2="328" y2="36" />
                </g>
                <g stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" fill="none">
                  <path d="M 72 38 Q 140 58, 210 75" />
                  <path d="M 112 118 Q 160 95, 210 75" />
                  <path d="M 215 24 L 210 75" />
                  <path d="M 210 75 Q 270 55, 328 36" />
                  <path d="M 210 75 Q 282 95, 355 108" />
                  <path d="M 72 38 Q 90 78, 112 118" strokeWidth="1.8" />
                </g>
              </g>
            )}
            {/* Stage 2: pruned optimal resilient loop */}
            {slimeStage === 2 && (
              <g stroke="var(--primary)" strokeWidth="3.8" strokeLinecap="round" fill="none">
                <path d="M 72 38 Q 140 60, 210 75" />
                <path d="M 112 118 Q 160 96, 210 75" />
                <path d="M 215 24 L 210 75" />
                <path d="M 210 75 Q 272 56, 328 36" />
                <path d="M 210 75 Q 285 95, 355 108" />
                <path d="M 328 36 Q 345 72, 355 108" strokeWidth="2.4" strokeDasharray="5 2" />
              </g>
            )}
            {/* Food Hubs */}
            {[
              { x: 210, y: 75, r: 8, label: lang === 'zh' ? '核心枢纽' : 'Hub' },
              { x: 72, y: 38, r: 5, label: 'A' },
              { x: 112, y: 118, r: 5, label: 'B' },
              { x: 215, y: 24, r: 5, label: 'C' },
              { x: 328, y: 36, r: 5, label: 'D' },
              { x: 355, y: 108, r: 5, label: 'E' }
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.x} cy={node.y} r={node.r} fill="var(--surface)" stroke="var(--primary)" strokeWidth="2.5" />
                <text x={node.x + 10} y={node.y + 4} fontSize={12} fill="var(--fg)">
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      )}

      {/* Audio A/B Comparison */}
      {renderAudioButtons()}
    </div>
  );
};
