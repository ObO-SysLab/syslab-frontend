'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SimulationPlayer } from '@/components/obo/simulation/SimulationPlayer';
import { createDocument, type SimulationDocument } from '@/components/obo/runtime/document.mjs';
import { registry } from '@/components/obo/runtime/index.mjs';
import { domains } from '@/components/obo/simulation/SimulationEditor';
import { demoModels } from '../models';

const listHref = '/challenges/obo/demo';
const playHref = (id: string) => `${listHref}/play?model=${encodeURIComponent(id)}`;
const linkClass = 'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:border-indigo-400';

export default function OboDemoPlayPage() {
  const [state, setState] = useState<{ id: string; document: SimulationDocument | null } | null>(null);
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('model') ?? '';
    setState({ id, document: Object.hasOwn(registry, id) ? createDocument(id) : null });
  }, []);

  const index = state ? demoModels.findIndex(m => m.id === state.id) : -1;
  const model = demoModels[index];
  const prev = index > 0 ? demoModels[index - 1] : null;
  const next = index >= 0 && index < demoModels.length - 1 ? demoModels[index + 1] : null;

  return <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 md:px-8">
    <div className="mx-auto max-w-[1500px] space-y-4">
      <Link href={listHref} className="text-sm text-slate-500 hover:text-indigo-600">← 템플릿 목록</Link>
      {!state ? <p role="status">화면을 불러오는 중입니다.</p>
        : !state.document || !model ? <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">없는 템플릿입니다. 목록에서 다시 골라 주세요.</p>
        : <>
          <header className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500">{domains[model.domain] ?? model.domain} · {index + 1} / {demoModels.length}</p>
              <h1 className="mt-1 text-2xl font-bold">{model.name}</h1>
              <p className="mt-1 text-sm text-slate-600">{model.learning_goal}</p>
            </div>
            {/* 다른 템플릿으로 넘어갈 때 재생 상태가 남지 않게 새로 불러온다 */}
            <nav aria-label="템플릿 이동" className="flex gap-2">
              {prev && <a href={playHref(prev.id)} className={linkClass}>← {prev.name}</a>}
              {next && <a href={playHref(next.id)} className={linkClass}>{next.name} →</a>}
            </nav>
          </header>
          <SimulationPlayer document={state.document}/>
        </>}
    </div>
  </main>;
}
