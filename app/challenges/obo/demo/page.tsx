'use client';

import Link from 'next/link';
import { SeaCritter } from '@/components/dv';
import { demoGroups, demoModels } from './models';

export default function OboDemoPage() {
  return <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 md:px-8">
    <div className="mx-auto max-w-[1400px] space-y-8">
      <header>
        <h1 className="text-2xl font-bold">OBO 템플릿 {demoModels.length}개</h1>
        <p className="mt-1 text-sm text-slate-600">하나를 고르면 재생 화면으로 이동합니다.</p>
      </header>
      {demoGroups.map(group => <section key={group.domain} aria-labelledby={`domain-${group.domain}`}>
        <h2 id={`domain-${group.domain}`} className="text-sm font-semibold text-slate-500">{group.label}</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {group.models.map(model => <li key={model.id}>
            <Link href={`/challenges/obo/demo/play?model=${encodeURIComponent(model.id)}`}
              className="flex h-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-indigo-400 focus-visible:outline-2 focus-visible:outline-indigo-500">
              <span className="size-12 shrink-0 overflow-hidden rounded-lg"><SeaCritter id={model.id}/></span>
              <span className="min-w-0">
                <strong className="block text-base text-slate-900">{model.name}</strong>
                <span className="mt-1 block text-sm leading-snug text-slate-600">{model.learning_goal}</span>
              </span>
            </Link>
          </li>)}
        </ul>
      </section>)}
    </div>
  </main>;
}
