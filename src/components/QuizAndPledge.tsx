import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  SDG4_TARGETS,
  type Sdg4Target,
  type StudentPledge,
} from '../data/sdg4Data';

interface QuizAndPledgeProps {
  prefilledTarget: Sdg4Target | null;
}

const STORAGE_KEY = 'lentera_empat_student_pledges_v1';

const DEFAULT_PLEDGES: StudentPledge[] = [
  {
    id: 'starter-1',
    studentName: 'Tim Literasi XI-A',
    schoolClass: 'Kelas XI',
    targetCode: '4.6',
    actionTitle: 'Tantangan Analisis Grafik Mingguan',
    concreteStep: 'Menyusun 1 infografik isu lokal dan 2 soal nalar di papan baca koridor setiap Senin pagi.',
    createdAt: '2 Des 2026',
    completed: false,
  },
];

export function QuizAndPledge({ prefilledTarget }: QuizAndPledgeProps) {
  // Quiz State
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  // Pledge Builder State
  const [pledges, setPledges] = useState<StudentPledge[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PLEDGES;
  });

  const [studentName, setStudentName] = useState('');
  const [schoolClass, setSchoolClass] = useState('Kelas XI');
  const [targetCode, setTargetCode] = useState('4.1');
  const [actionTitle, setActionTitle] = useState('');
  const [concreteStep, setConcreteStep] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledTarget) {
      setTargetCode(prefilledTarget.code);
      setActionTitle(prefilledTarget.studentProjectTitle);
      setConcreteStep(prefilledTarget.actionSteps[0] || '');
      setFormNotice(
        `Templat proyek Target ${prefilledTarget.code} telah dimuat. Lengkapi nama Anda lalu simpan.`
      );
    }
  }, [prefilledTarget]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pledges));
    } catch {
      // Ignore storage errors
    }
  }, [pledges]);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const hasAnsweredCurrent = selectedOption !== null;
  const correctCount = QUIZ_QUESTIONS.reduce(
    (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
    0
  );

  const handleSelectOption = (idx: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedOption(idx);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
  };

  const handleNextQuestion = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers({});
    setQuizFinished(false);
  };

  const handleAddPledge = (e: FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !actionTitle.trim() || !concreteStep.trim()) {
      setFormNotice('Mohon isi nama, judul inovasi, dan langkah nyata sebelum menyimpan.');
      return;
    }

    const newPledge: StudentPledge = {
      id: `pledge-${Date.now()}`,
      studentName: studentName.trim(),
      schoolClass: schoolClass.trim() || 'Kelas XI',
      targetCode,
      actionTitle: actionTitle.trim(),
      concreteStep: concreteStep.trim(),
      createdAt: new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(new Date()),
      completed: false,
    };

    setPledges((prev) => [newPledge, ...prev]);
    setActionTitle('');
    setConcreteStep('');
    setFormNotice('Rencana aksi berhasil disimpan ke papan komitmen Anda.');
  };

  const togglePledgeDone = (id: string) => {
    setPledges((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const removePledge = (id: string) => {
    setPledges((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section
      id="kuis-aksi"
      className="py-16 lg:py-20 border-t border-slate-200 bg-[#F8FAFC]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium tracking-wide text-[#C5192D] mb-2">
            03. Uji Pemahaman &amp; Rencana Aksi
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight text-balance">
            Kuis Studi Kasus &amp; Kartu Komitmen Inovasi
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Uji ketajaman analisis Anda dalam menyelesaikan masalah nyata di sekolah, lalu susun komitmen aksi pribadi atau kelompok kelas XI Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: 5-Question Scenario Quiz */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Kuis Diagnostik Studi Kasus
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {quizFinished
                    ? 'Evaluasi hasil pemahaman Anda'
                    : `Pertanyaan ${currentIdx + 1} dari ${QUIZ_QUESTIONS.length} · ${currentQuestion.targetRef}`}
                </p>
              </div>
              <span className="text-xs font-mono font-semibold tabular-nums text-slate-700">
                Benar: {correctCount}/{QUIZ_QUESTIONS.length}
              </span>
            </div>

            {!quizFinished ? (
              <div className="mt-6">
                <p className="text-base font-medium text-slate-900 leading-relaxed">
                  {currentQuestion.scenario}
                </p>

                <div className="mt-5 space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let stateClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50';
                    if (hasAnsweredCurrent) {
                      if (isCorrect) {
                        stateClass =
                          'border-emerald-600 bg-emerald-50/70 text-emerald-950';
                      } else if (isPicked && !isCorrect) {
                        stateClass =
                          'border-rose-500 bg-rose-50/70 text-rose-950';
                      } else {
                        stateClass = 'border-slate-200 bg-slate-50 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={hasAnsweredCurrent}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-4 rounded-lg border text-sm leading-relaxed transition-colors flex items-start gap-3 ${stateClass}`}
                      >
                        <span className="font-mono text-xs font-semibold pt-0.5 shrink-0">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {hasAnsweredCurrent && isCorrect && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                            aria-label="Jawaban tepat"
                          />
                        )}
                        {hasAnsweredCurrent && isPicked && !isCorrect && (
                          <XCircle
                            className="w-4 h-4 text-rose-700 shrink-0 mt-0.5"
                            aria-label="Kurang tepat"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnsweredCurrent && (
                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-semibold mb-1.5">
                      {selectedOption === currentQuestion.correctIndex ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          Analisis Tepat
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-rose-700">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          Perlu Peninjauan Ulang
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="mt-4 px-4 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      {currentIdx < QUIZ_QUESTIONS.length - 1
                        ? 'Lanjut ke Pertanyaan Berikutnya'
                        : 'Lihat Ringkasan Hasil'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-6">
                <div className="p-5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Capaian Kuis Studi Kasus</div>
                  <div className="mt-1 text-3xl font-semibold font-mono tabular-nums text-slate-900">
                    {correctCount} / {QUIZ_QUESTIONS.length} Benar
                  </div>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {correctCount >= 4
                      ? 'Pemahaman Anda terhadap prinsip inklusi, literasi fungsional, dan aksi nyata SDG 4 sangat kuat. Gunakan rancangan di sebelah kanan untuk mewujudkannya di sekolah.'
                      : 'Anda sudah memahami dasar SDG 4. Coba tinjau kembali simulator dan detail Target 4.1–4.c untuk memperdalam strategi solusi berbasis bukti.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Ulangi Kuis</span>
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: Student Innovation Action Plan Builder */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Kartu Komitmen Aksi Kelas XI
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tersimpan otomatis di peramban Anda
                </p>
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-600">
                {pledges.length} Rencana
              </span>
            </div>

            <form onSubmit={handleAddPledge} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pledge-name"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Nama Siswa / Tim
                  </label>
                  <input
                    id="pledge-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Contoh: Raka & Tim XI-2"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pledge-class"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Kelas / Sekolah
                  </label>
                  <input
                    id="pledge-class"
                    type="text"
                    value={schoolClass}
                    onChange={(e) => setSchoolClass(e.target.value)}
                    placeholder="Contoh: XI IPA 1"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="pledge-target"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Fokus Target SDG 4
                  </label>
                  <select
                    id="pledge-target"
                    value={targetCode}
                    onChange={(e) => setTargetCode(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  >
                    {SDG4_TARGETS.map((t) => (
                      <option key={t.code} value={t.code}>
                        Target {t.code}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="pledge-title"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Nama Program Inovasi
                  </label>
                  <input
                    id="pledge-title"
                    type="text"
                    value={actionTitle}
                    onChange={(e) => setActionTitle(e.target.value)}
                    placeholder="Contoh: Klub Tutor Sebaya Rabu Sore"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="pledge-step"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Langkah Pertama yang Dapat Dilakukan Minggu Ini
                </label>
                <textarea
                  id="pledge-step"
                  rows={2}
                  value={concreteStep}
                  onChange={(e) => setConcreteStep(e.target.value)}
                  placeholder="Jelaskan langkah konkret yang terukur..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                />
              </div>

              {formNotice && (
                <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-md px-3 py-2">
                  {formNotice}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#C5192D] hover:bg-[#A61425] rounded-lg transition-colors"
              >
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span>Simpan Kartu Komitmen</span>
              </button>
            </form>

            {/* Saved Pledges List */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="text-xs font-medium text-slate-500 mb-3">
                Daftar Rencana Aksi Tersimpan
              </div>
              {pledges.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  Belum ada komitmen aksi tersimpan. Buat rencana pertama Anda di atas.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {pledges.map((item) => (
                    <li
                      key={item.id}
                      className="py-3.5 flex items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => togglePledgeDone(item.id)}
                          aria-label={`Tandai ${item.actionTitle} selesai`}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-[#059669] focus:ring-[#0284C7] cursor-pointer"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono font-semibold text-[#C5192D]">
                              Target {item.targetCode}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.studentName}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.schoolClass}</span>
                          </div>
                          <div
                            className={`text-sm font-semibold mt-0.5 ${
                              item.completed
                                ? 'line-through text-slate-400'
                                : 'text-slate-900'
                            }`}
                          >
                            {item.actionTitle}
                          </div>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {item.concreteStep}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removePledge(item.id)}
                        aria-label={`Hapus ${item.actionTitle}`}
                        className="p-2 text-slate-400 hover:text-rose-700 rounded-md transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
