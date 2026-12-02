import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  SDG4_TARGETS,
  type Sdg4Target,
  type TargetCategory,
} from '../data/sdg4Data';
import { ResilientImage } from './ResilientImage';

interface TargetExplorerProps {
  selectedTargetCode: string;
  onSelectTargetCode: (code: string) => void;
  onStartActionPlan: (target: Sdg4Target) => void;
}

const FILTER_OPTIONS: { id: TargetCategory; label: string }[] = [
  { id: 'all', label: 'Semua Target' },
  { id: 'learning', label: 'Pembelajaran & Literasi' },
  { id: 'inclusion', label: 'Inklusi & Fasilitas' },
  { id: 'capacity', label: 'Guru & Keterampilan' },
];

export function TargetExplorer({
  selectedTargetCode,
  onSelectTargetCode,
  onStartActionPlan,
}: TargetExplorerProps) {
  const [filter, setFilter] = useState<TargetCategory>('all');

  const filteredTargets = useMemo(() => {
    if (filter === 'all') return SDG4_TARGETS;
    return SDG4_TARGETS.filter((t) => t.category === filter);
  }, [filter]);

  const activeTarget = useMemo(() => {
    return (
      filteredTargets.find((t) => t.code === selectedTargetCode) ||
      SDG4_TARGETS.find((t) => t.code === selectedTargetCode) ||
      filteredTargets[0] ||
      SDG4_TARGETS[0]
    );
  }, [filteredTargets, selectedTargetCode]);

  const handleFilterChange = (nextFilter: TargetCategory) => {
    setFilter(nextFilter);
    const matches =
      nextFilter === 'all'
        ? SDG4_TARGETS
        : SDG4_TARGETS.filter((t) => t.category === nextFilter);
    if (matches.length > 0 && !matches.some((m) => m.code === selectedTargetCode)) {
      onSelectTargetCode(matches[0].code);
    }
  };

  return (
    <section id="targets" className="py-16 lg:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + Filter Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#C5192D] mb-2">
              02. Peta Target &amp; Ide Inovasi Kelas XI
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight text-balance">
              Dari Target Global ke Proyek Nyata di Sekolah
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Pilih salah satu target SDG 4 untuk mempelajari konteks tantangannya di Indonesia sekaligus rancangan proyek inovasi yang dapat dijalankan siswa SMA kelas XI.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori target SDG 4"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(opt.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Explorer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Target Selector List */}
          <div className="lg:col-span-5 divide-y divide-slate-200 border-t border-b border-slate-200">
            {filteredTargets.map((target) => {
              const isSelected = activeTarget.code === target.code;
              return (
                <button
                  key={target.code}
                  type="button"
                  onClick={() => onSelectTargetCode(target.code)}
                  className={`w-full text-left py-4 px-4 transition-colors flex items-start gap-4 ${
                    isSelected
                      ? 'bg-slate-50'
                      : 'bg-white hover:bg-slate-50/70'
                  }`}
                >
                  <span
                    className={`font-mono text-sm font-semibold tabular-nums pt-0.5 shrink-0 ${
                      isSelected ? 'text-[#C5192D]' : 'text-slate-400'
                    }`}
                  >
                    {target.code}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                      <span>{target.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{target.estimatedTimeline.split('·')[0].trim()}</span>
                    </div>
                    <div
                      className={`text-sm font-semibold leading-snug ${
                        isSelected ? 'text-slate-900' : 'text-slate-800'
                      }`}
                    >
                      {target.title}
                    </div>
                    <div className="text-xs text-slate-600 mt-1 truncate">
                      Inovasi: {target.studentProjectTitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Target & Student Innovation Detail Canvas */}
          <div
            id="inovasi"
            className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-mono font-semibold text-[#C5192D]">
                Target {activeTarget.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeTarget.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeTarget.estimatedTimeline}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight text-balance">
              {activeTarget.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              {activeTarget.summary}
            </p>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="text-xs font-medium text-slate-500 mb-1.5">
                Konteks Tantangan di Indonesia
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeTarget.indonesianContext}
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-[#0284C7]">
                  Rancangan Proyek Siswa Kelas XI
                </span>
                <span className="text-xs font-mono text-slate-500">
                  {activeTarget.keyMetric}
                </span>
              </div>
              <h4 className="text-lg font-semibold text-slate-900">
                {activeTarget.studentProjectTitle}
              </h4>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                {activeTarget.studentProjectSummary}
              </p>

              <ol className="mt-4 space-y-2.5">
                {activeTarget.actionSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="w-5 h-5 rounded-full bg-white border border-slate-300 text-slate-700 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-200">
                <div className="inline-flex items-center gap-2 text-xs text-slate-600">
                  <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  <span>Siap diadaptasi untuk proyek kelas atau OSIS</span>
                </div>
                <button
                  type="button"
                  onClick={() => onStartActionPlan(activeTarget)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Jadikan Rencana Aksi Saya</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Two Curated Visual Field Stories */}
        <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <article className="flex flex-col justify-between bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <ResilientImage
                src="/src/assets/images/card_literacy_innovation_1796212311939.jpg"
                alt="Dua siswa SMA berkolaborasi dalam sesi tutor sebaya menggunakan buku catatan dan tablet"
                fallbackTitle="Praktik Tutor Sebaya & Literasi"
                aspectClassName="aspect-[4/3]"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs text-slate-500 mb-2">
                  Praktik Baik · Target 4.1 &amp; 4.6
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Kolaborasi Belajar Sebaya Menekan Kesenjangan Pemahaman
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Pendampingan antarsiswa membantu teman sekelas memahami konsep geometri dan literasi baca tanpa rasa canggung bertanya di kelas besar.
                </p>
              </div>
            </div>
          </article>

          <article className="flex flex-col justify-between bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <ResilientImage
                src="/src/assets/images/card_inclusive_campus_1796212312030.jpg"
                alt="Halaman sekolah modern dengan jalur landai aksesibel dan pendopo belajar terbuka"
                fallbackTitle="Lingkungan Sekolah Ramah & Inklusif"
                aspectClassName="aspect-[4/3]"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs text-slate-500 mb-2">
                  Lingkungan Belajar · Target 4.5 &amp; 4.a
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Arsitektur Ramah Akses Membuka Ruang Belajar untuk Semua
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Jalur landai yang aman, ruang diskusi terbuka, dan pencahayaan alami membuat sekolah nyaman bagi seluruh siswa termasuk penyandang disabilitas.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
