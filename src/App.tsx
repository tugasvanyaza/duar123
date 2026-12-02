import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { EducationSimulator } from './components/EducationSimulator';
import { QuizAndPledge } from './components/QuizAndPledge';
import { ResilientImage } from './components/ResilientImage';
import { TargetExplorer } from './components/TargetExplorer';
import { HERO_STATS, type Sdg4Target } from './data/sdg4Data';

export default function App() {
  const [selectedTargetCode, setSelectedTargetCode] = useState<string>('4.1');
  const [prefilledTarget, setPrefilledTarget] = useState<Sdg4Target | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyFocusTarget = (targetCode: string) => {
    setSelectedTargetCode(targetCode);
    scrollToSection('targets');
  };

  const handleStartActionPlan = (target: Sdg4Target) => {
    setPrefilledTarget(target);
    scrollToSection('kuis-aksi');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#beranda"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Lentera Empat
          </a>

          {/* Zone 2: 4 Single-line Nav Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#simulator"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Simulator
            </a>
            <a
              href="#targets"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Target 4.1–4.c
            </a>
            <a
              href="#inovasi"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ide Inovasi
            </a>
            <a
              href="#kuis-aksi"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Kuis &amp; Aksi
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('simulator')}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#C5192D] hover:bg-[#A61425] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Mulai Simulasi
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split Section */}
        <section id="beranda" className="bg-white py-12 lg:py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-xs font-medium tracking-wide text-slate-500 mb-3">
                  Proyek Inovasi Siswa Kelas XI · Tujuan Pembangunan Berkelanjutan 4
                </p>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-slate-900 leading-[1.15] tracking-tight text-balance">
                  Wujudkan Pendidikan Inklusif &amp; Berkualitas dari Ruang Kelas Kita
                </h1>

                <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-xl">
                  Lentera Empat adalah ruang belajar interaktif bagi pelajar SMA untuk menyimulasikan faktor penentu mutu sekolah, memahami target global SDG 4, dan merancang aksi nyata yang berdampak bagi teman sebaya.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('simulator')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C5192D] hover:bg-[#A61425] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Jalankan Simulator Ekosistem</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#targets"
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Jelajahi Target 4.1–4.c</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src="/src/assets/images/hero_sdg4_classroom_1796212312230.jpg"
                    alt="Siswa SMA Indonesia berdiskusi dan belajar bersama di perpustakaan sekolah yang terang"
                    fallbackTitle="Kolaborasi Siswa Kelas XI untuk SDG 4"
                    aspectClassName="aspect-video lg:h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column SDG 4 Fact Strip */}
            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-800">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                    {stat.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1: Interactive Simulator */}
        <EducationSimulator onApplyFocusTarget={handleApplyFocusTarget} />

        {/* Section 2: SDG 4 Target Explorer & Student Innovation Projects */}
        <TargetExplorer
          selectedTargetCode={selectedTargetCode}
          onSelectTargetCode={setSelectedTargetCode}
          onStartActionPlan={handleStartActionPlan}
        />

        {/* Section 3: Diagnostic Quiz & Student Action Plan Builder */}
        <QuizAndPledge prefilledTarget={prefilledTarget} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-display text-base font-semibold text-slate-900">
              Lentera Empat
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Media Inovasi Pembelajaran SDG 4 (Pendidikan Berkualitas) · Disusun untuk Pelajar Kelas XI SMA
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#beranda" className="hover:text-slate-900 transition-colors">
              Beranda
            </a>
            <a href="#simulator" className="hover:text-slate-900 transition-colors">
              Simulator
            </a>
            <a href="#targets" className="hover:text-slate-900 transition-colors">
              Target SDG 4
            </a>
            <a href="#kuis-aksi" className="hover:text-slate-900 transition-colors">
              Kuis &amp; Aksi
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
