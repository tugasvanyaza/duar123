import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import {
  SIMULATION_PRESETS,
  type SimulationParams,
} from '../data/sdg4Data';

interface EducationSimulatorProps {
  onApplyFocusTarget?: (targetCode: string) => void;
}

export function EducationSimulator({ onApplyFocusTarget }: EducationSimulatorProps) {
  const [params, setParams] = useState<SimulationParams>(SIMULATION_PRESETS[1].params);
  const [activePresetId, setActivePresetId] = useState<string>('literacy-push');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [phaseTick, setPhaseTick] = useState<number>(0);

  // Smooth particle animation phase & optional progressive simulation playback
  useEffect(() => {
    const interval = window.setInterval(() => {
      setPhaseTick((prev) => (prev + 1) % 1000);
      if (isPlaying) {
        setParams((prev) => {
          const target = SIMULATION_PRESETS[2].params;
          const step = (current: number, goal: number) => {
            if (Math.abs(goal - current) <= 1) return goal;
            return current < goal ? current + 1 : current - 1;
          };
          const next: SimulationParams = {
            trainedTeachers: step(prev.trainedTeachers, target.trainedTeachers),
            literacyAccess: step(prev.literacyAccess, target.literacyAccess),
            inclusiveFacilities: step(prev.inclusiveFacilities, target.inclusiveFacilities),
            studentAid: step(prev.studentAid, target.studentAid),
          };
          if (
            next.trainedTeachers === target.trainedTeachers &&
            next.literacyAccess === target.literacyAccess &&
            next.inclusiveFacilities === target.inclusiveFacilities &&
            next.studentAid === target.studentAid
          ) {
            setIsPlaying(false);
            setActivePresetId('ideal-2030');
          }
          return next;
        });
      }
    }, 80);

    return () => window.clearInterval(interval);
  }, [isPlaying]);

  const metrics = useMemo(() => {
    const { trainedTeachers, literacyAccess, inclusiveFacilities, studentAid } = params;

    // Weighted SDG 4 composite scores
    const readinessIndex = Math.round(
      trainedTeachers * 0.30 +
        literacyAccess * 0.28 +
        inclusiveFacilities * 0.22 +
        studentAid * 0.20
    );

    const inclusiveParticipation = Math.round(
      inclusiveFacilities * 0.48 + studentAid * 0.37 + trainedTeachers * 0.15
    );

    const literacyMastery = Math.round(
      literacyAccess * 0.52 + trainedTeachers * 0.38 + studentAid * 0.10
    );

    // Grade VII -> XII retention & mastery curve
    const grades = ['VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const baseEntry = Math.min(98, Math.round(62 + studentAid * 0.22 + inclusiveFacilities * 0.14));
    const curvePoints = grades.map((grade, idx) => {
      const transitionPenalty =
        idx >= 3 ? Math.max(0, (70 - studentAid) * 0.22 + (65 - inclusiveFacilities) * 0.15) : 0;
      const learningLift =
        idx * ((trainedTeachers * 0.045 + literacyAccess * 0.045) - 2.9);
      const raw = baseEntry - transitionPenalty + learningLift;
      const clamped = Math.max(22, Math.min(98, Math.round(raw)));
      return { grade, value: clamped };
    });

    // Identify primary bottleneck for contextual explanation
    const levers = [
      {
        key: 'trainedTeachers',
        label: 'Rasio Guru Terlatih',
        value: trainedTeachers,
        target: '4.c',
        advice:
          'Dukung guru melalui forum umpan balik gaya belajar dan bantu siapkan media ajar interaktif.',
      },
      {
        key: 'literacyAccess',
        label: 'Akses Perpustakaan & Literasi',
        value: literacyAccess,
        target: '4.6',
        advice:
          'Bentuk pojok baca digital-cetak dan tantangan analisis grafik mingguan di koridor sekolah.',
      },
      {
        key: 'inclusiveFacilities',
        label: 'Fasilitas Inklusi & Ramah Anak',
        value: inclusiveFacilities,
        target: '4.a',
        advice:
          'Lakukan audit jalur akses kursi roda, pencahayaan kelas, dan siapkan materi audio-transkrip.',
      },
      {
        key: 'studentAid',
        label: 'Beasiswa & Bantuan Akses Siswa',
        value: studentAid,
        target: '4.1',
        advice:
          'Inisiasi bank buku bekas layak pakai dan program tutor sebaya gratis agar tidak ada siswa tertinggal.',
      },
    ];
    const bottleneck = [...levers].sort((a, b) => a.value - b.value)[0];

    let status: 'optimal' | 'warning' | 'critical' = 'warning';
    if (readinessIndex >= 78 && bottleneck.value >= 65) {
      status = 'optimal';
    } else if (readinessIndex < 52 || bottleneck.value < 35) {
      status = 'critical';
    }

    return {
      readinessIndex,
      inclusiveParticipation,
      literacyMastery,
      curvePoints,
      bottleneck,
      status,
    };
  }, [params]);

  const handleSliderChange = (key: keyof SimulationParams, val: number) => {
    setIsPlaying(false);
    setActivePresetId('custom');
    setParams((prev) => ({ ...prev, [key]: val }));
  };

  const applyPreset = (presetId: string) => {
    const found = SIMULATION_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setIsPlaying(false);
    setActivePresetId(presetId);
    setParams(found.params);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActivePresetId('baseline-3t');
    setParams(SIMULATION_PRESETS[0].params);
  };

  // Flow particle offsets along horizontal segments
  const particleSpeed = 0.6 + (metrics.readinessIndex / 100) * 1.4;
  const particleOffsets = [0, 0.33, 0.66].map(
    (offset) => ((phaseTick * 0.014 * particleSpeed + offset) % 1)
  );

  // SVG Coordinate Chart geometry
  const chartW = 540;
  const chartH = 190;
  const padL = 40;
  const padR = 20;
  const padT = 18;
  const padB = 30;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;

  const polylineCoords = metrics.curvePoints.map((pt, i) => {
    const x = padL + (i / (metrics.curvePoints.length - 1)) * innerW;
    const y = padT + (1 - pt.value / 100) * innerH;
    return { ...pt, x, y };
  });

  const pathD = polylineCoords
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaD = `${pathD} L ${polylineCoords[polylineCoords.length - 1].x.toFixed(1)} ${(
    padT + innerH
  ).toFixed(1)} L ${polylineCoords[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

  const thresholdY = padT + (1 - 80 / 100) * innerH;

  return (
    <section
      id="simulator"
      className="py-16 lg:py-20 border-t border-slate-200 bg-[#F8FAFC]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium tracking-wide text-[#C5192D] mb-2">
            01. Laboratorium Simulasi SDG 4
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight text-balance">
            Simulator Ekosistem Sekolah Inklusif
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Geser empat tuas kebijakan sekolah di kanan untuk mengamati pengaruhnya secara langsung terhadap arus partisipasi siswa dan kurva ketuntasan belajar dari kelas VII hingga XII.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT ZONE: Interactive Visual Stage */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Visualisasi Aliran Belajar & Retensi Siswa
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Model interaktif berbasis 4 indikator utama SDG 4
                </p>
              </div>

              {/* Dual-coded status indicator (Icon + Text label, never hue alone) */}
              {metrics.status === 'optimal' && (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md whitespace-nowrap shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>OPTIMAL · SIAP 2030</span>
                </div>
              )}
              {metrics.status === 'warning' && (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md whitespace-nowrap shrink-0">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>PERLU PENGUATAN</span>
                </div>
              )}
              {metrics.status === 'critical' && (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-md whitespace-nowrap shrink-0">
                  <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>KRITIS · RISIKO PUTUS SEKOLAH</span>
                </div>
              )}
            </div>

            {/* Flow Diagram SVG */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>Diagram Aliran Ekosistem Sekolah</span>
                <span className="font-mono tabular-nums">
                  Kecepatan Arus: {particleSpeed.toFixed(1)}x
                </span>
              </div>
              <div className="w-full overflow-hidden rounded-lg border border-slate-100 bg-slate-50/70 p-3">
                <svg
                  viewBox="0 0 640 132"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Diagram aliran empat tahap ekosistem pendidikan SDG 4"
                >
                  {/* Connecting Pathways */}
                  <line x1="138" y1="58" x2="188" y2="58" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
                  <line x1="308" y1="58" x2="358" y2="58" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
                  <line x1="478" y1="58" x2="528" y2="58" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />

                  {/* Active colored pathway overlays */}
                  <line
                    x1="138"
                    y1="58"
                    x2="188"
                    y2="58"
                    stroke={params.studentAid >= 55 ? '#0284C7' : '#D97706'}
                    strokeWidth="3"
                    strokeOpacity="0.65"
                  />
                  <line
                    x1="308"
                    y1="58"
                    x2="358"
                    y2="58"
                    stroke={params.inclusiveFacilities >= 55 ? '#0284C7' : '#D97706'}
                    strokeWidth="3"
                    strokeOpacity="0.65"
                  />
                  <line
                    x1="478"
                    y1="58"
                    x2="528"
                    y2="58"
                    stroke={metrics.literacyMastery >= 65 ? '#059669' : '#D97706'}
                    strokeWidth="3"
                    strokeOpacity="0.7"
                  />

                  {/* Animated moving particles */}
                  {particleOffsets.map((t, idx) => (
                    <g key={idx}>
                      <circle
                        cx={138 + t * 50}
                        cy={58}
                        r="3.5"
                        fill={params.studentAid >= 55 ? '#0284C7' : '#DC2626'}
                      />
                      <circle
                        cx={308 + t * 50}
                        cy={58}
                        r="3.5"
                        fill={params.inclusiveFacilities >= 55 ? '#0284C7' : '#DC2626'}
                      />
                      <circle
                        cx={478 + t * 50}
                        cy={58}
                        r="3.5"
                        fill={metrics.literacyMastery >= 65 ? '#059669' : '#D97706'}
                      />
                    </g>
                  ))}

                  {/* Node 1: Akses Awal */}
                  <g transform="translate(12, 22)">
                    <rect
                      width="126"
                      height="72"
                      rx="8"
                      fill="#FFFFFF"
                      stroke={params.studentAid >= 55 ? '#0284C7' : '#CBD5E1'}
                      strokeWidth="1.5"
                    />
                    <text x="12" y="24" fontSize="11" fontWeight="600" fill="#0F172A">
                      1. Akses Awal
                    </text>
                    <text x="12" y="42" fontSize="10" fill="#64748B">
                      Beasiswa &amp; Jarak
                    </text>
                    <text
                      x="12"
                      y="60"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#0284C7"
                    >
                      {params.studentAid}%
                    </text>
                  </g>

                  {/* Node 2: Ruang Inklusif */}
                  <g transform="translate(188, 22)">
                    <rect
                      width="120"
                      height="72"
                      rx="8"
                      fill="#FFFFFF"
                      stroke={params.inclusiveFacilities >= 55 ? '#0284C7' : '#CBD5E1'}
                      strokeWidth="1.5"
                    />
                    <text x="12" y="24" fontSize="11" fontWeight="600" fill="#0F172A">
                      2. Ruang Aman
                    </text>
                    <text x="12" y="42" fontSize="10" fill="#64748B">
                      Inklusi &amp; Sarana
                    </text>
                    <text
                      x="12"
                      y="60"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#0284C7"
                    >
                      {params.inclusiveFacilities}%
                    </text>
                  </g>

                  {/* Node 3: Mutu Belajar */}
                  <g transform="translate(358, 22)">
                    <rect
                      width="120"
                      height="72"
                      rx="8"
                      fill="#FFFFFF"
                      stroke={metrics.literacyMastery >= 65 ? '#059669' : '#CBD5E1'}
                      strokeWidth="1.5"
                    />
                    <text x="12" y="24" fontSize="11" fontWeight="600" fill="#0F172A">
                      3. Mutu Belajar
                    </text>
                    <text x="12" y="42" fontSize="10" fill="#64748B">
                      Guru &amp; Literasi
                    </text>
                    <text
                      x="12"
                      y="60"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#059669"
                    >
                      {metrics.literacyMastery}%
                    </text>
                  </g>

                  {/* Node 4: Capaian 2030 */}
                  <g transform="translate(528, 22)">
                    <rect
                      width="100"
                      height="72"
                      rx="8"
                      fill={metrics.readinessIndex >= 78 ? '#ECFDF5' : '#FFF1F2'}
                      stroke={metrics.readinessIndex >= 78 ? '#059669' : '#C5192D'}
                      strokeWidth="1.5"
                    />
                    <text x="10" y="24" fontSize="11" fontWeight="600" fill="#0F172A">
                      4. SDG 4
                    </text>
                    <text x="10" y="42" fontSize="10" fill="#475569">
                      Indeks Siap
                    </text>
                    <text
                      x="10"
                      y="60"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                      fill={metrics.readinessIndex >= 78 ? '#047857' : '#C5192D'}
                    >
                      {metrics.readinessIndex}/100
                    </text>
                  </g>

                  <text x="12" y="120" fontSize="10" fill="#64748B">
                    Hambatan terkecil mempercepat arus retensi siswa hingga lulus SMA/SMK.
                  </text>
                </svg>
              </div>
            </div>

            {/* Coordinate Chart SVG: Retention & Mastery Curve */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>Kurva Kesiapan &amp; Retensi Belajar (Kelas VII–XII)</span>
                <span className="font-mono tabular-nums text-emerald-700">
                  Garis Target 2030: 80%
                </span>
              </div>
              <div className="w-full rounded-lg border border-slate-100 bg-white p-2">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Grafik kurva kesiapan belajar dari kelas VII hingga XII"
                >
                  {/* Grid lines */}
                  {[25, 50, 75, 100].map((tick) => {
                    const y = padT + (1 - tick / 100) * innerH;
                    return (
                      <g key={tick}>
                        <line
                          x1={padL}
                          y1={y}
                          x2={chartW - padR}
                          y2={y}
                          stroke="#F1F5F9"
                          strokeWidth="1"
                        />
                        <text
                          x={padL - 8}
                          y={y + 3}
                          textAnchor="end"
                          fontSize="10"
                          fontFamily="IBM Plex Mono, monospace"
                          fill="#64748B"
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Target 2030 Equilibrium Line (80%) */}
                  <line
                    x1={padL}
                    y1={thresholdY}
                    x2={chartW - padR}
                    y2={thresholdY}
                    stroke="#059669"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={chartW - padR}
                    y={thresholdY - 5}
                    textAnchor="end"
                    fontSize="9.5"
                    fontWeight="600"
                    fill="#059669"
                  >
                    Ambang Target SDG 4 (80%)
                  </text>

                  {/* Area under curve */}
                  <path d={areaD} fill="#0284C7" fillOpacity="0.08" />

                  {/* Main Curve */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Data points & X-axis labels */}
                  {polylineCoords.map((pt) => (
                    <g key={pt.grade}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="4.5"
                        fill="#FFFFFF"
                        stroke={pt.value >= 80 ? '#059669' : '#C5192D'}
                        strokeWidth="2.2"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono, monospace"
                        fill="#0F172A"
                      >
                        {pt.value}%
                      </text>
                      <text
                        x={pt.x}
                        y={chartH - 8}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="500"
                        fill="#475569"
                      >
                        Kls {pt.grade}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Key Computed Metrics Strip */}
            <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <div className="text-xs text-slate-500">Indeks Kesiapan SDG 4</div>
                <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-slate-900">
                  {metrics.readinessIndex}
                  <span className="text-sm font-normal text-slate-400"> / 100</span>
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Skor gabungan 4 pilar</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Partisipasi Inklusif</div>
                <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-[#0284C7]">
                  {metrics.inclusiveParticipation}%
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Akses aman &amp; setara</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Ketuntasan Literasi</div>
                <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-[#059669]">
                  {metrics.literacyMastery}%
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Kecakapan baca &amp; nalar</div>
              </div>
            </div>
          </div>

          {/* RIGHT ZONE: Control & Concept Deck */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div>
              <div className="text-xs font-medium text-slate-500 mb-2">
                Skenario Cepat
              </div>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg">
                {SIMULATION_PRESETS.map((preset) => {
                  const active = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#C5192D] hover:bg-[#A61425] rounded-lg transition-colors whitespace-nowrap"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>Jeda Progresi</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>Simulasi ke 2030</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {/* Labeled Parameter Sliders */}
            <div className="space-y-5 pt-2 border-t border-slate-100">
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="slider-teachers"
                    className="text-sm font-medium text-slate-800"
                  >
                    Rasio Guru Terlatih
                  </label>
                  <span className="text-sm font-mono font-semibold tabular-nums text-slate-900">
                    {params.trainedTeachers}%
                  </span>
                </div>
                <input
                  id="slider-teachers"
                  type="range"
                  min={30}
                  max={100}
                  value={params.trainedTeachers}
                  onChange={(e) =>
                    handleSliderChange('trainedTeachers', Number(e.target.value))
                  }
                  className="sdg-slider"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>Target 4.c · Pedagogi Interaktif</span>
                  <span className="font-mono">30%–100%</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="slider-literacy"
                    className="text-sm font-medium text-slate-800"
                  >
                    Akses Perpustakaan &amp; Literasi
                  </label>
                  <span className="text-sm font-mono font-semibold tabular-nums text-slate-900">
                    {params.literacyAccess}%
                  </span>
                </div>
                <input
                  id="slider-literacy"
                  type="range"
                  min={20}
                  max={100}
                  value={params.literacyAccess}
                  onChange={(e) =>
                    handleSliderChange('literacyAccess', Number(e.target.value))
                  }
                  className="sdg-slider"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>Target 4.6 · Bahan Baca &amp; Numerasi</span>
                  <span className="font-mono">20%–100%</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="slider-inclusion"
                    className="text-sm font-medium text-slate-800"
                  >
                    Fasilitas Inklusi &amp; Ramah Anak
                  </label>
                  <span className="text-sm font-mono font-semibold tabular-nums text-slate-900">
                    {params.inclusiveFacilities}%
                  </span>
                </div>
                <input
                  id="slider-inclusion"
                  type="range"
                  min={10}
                  max={100}
                  value={params.inclusiveFacilities}
                  onChange={(e) =>
                    handleSliderChange('inclusiveFacilities', Number(e.target.value))
                  }
                  className="sdg-slider"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>Target 4.a · Akses Disabilitas &amp; Aman</span>
                  <span className="font-mono">10%–100%</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="slider-aid"
                    className="text-sm font-medium text-slate-800"
                  >
                    Beasiswa &amp; Bantuan Akses Siswa
                  </label>
                  <span className="text-sm font-mono font-semibold tabular-nums text-slate-900">
                    {params.studentAid}%
                  </span>
                </div>
                <input
                  id="slider-aid"
                  type="range"
                  min={15}
                  max={100}
                  value={params.studentAid}
                  onChange={(e) =>
                    handleSliderChange('studentAid', Number(e.target.value))
                  }
                  className="sdg-slider"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>Target 4.1 &amp; 4.5 · Retensi Ekonomi</span>
                  <span className="font-mono">15%–100%</span>
                </div>
              </div>
            </div>

            {/* Dynamic Contextual Diagnosis */}
            <div className="pt-5 border-t border-slate-100">
              <div className="text-xs font-medium text-slate-500 mb-1">
                Diagnosis Prioritas · Target {metrics.bottleneck.target}
              </div>
              <p className="text-sm font-semibold text-slate-900">
                Titik penguatan utama: {metrics.bottleneck.label} ({metrics.bottleneck.value}%)
              </p>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {metrics.bottleneck.advice}
              </p>
              {onApplyFocusTarget && (
                <button
                  type="button"
                  onClick={() => onApplyFocusTarget(metrics.bottleneck.target)}
                  className="mt-3 text-xs font-semibold text-[#C5192D] hover:text-[#991B1B] underline underline-offset-4 transition-colors"
                >
                  Lihat rancangan aksi siswa untuk Target {metrics.bottleneck.target} →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
