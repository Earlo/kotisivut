import AnswerStatements from '@/components/AnswerStatements';
import { answerAnchorId } from '@/lib/answerLinks';
import { contentDates } from '@/lib/contentDates';
import { proMarkkinatalous, proMarkkinatalousQuestions } from '@/lib/proMarkkinatalous';
import type { Metadata } from 'next';
import Link from 'next/link';

const description =
  'Visa Pollarin 15 vastausta Pro-markkinatalous-hakemukseen 2026-7 sekä perustelut jokaiselle valinnalle.';

export const metadata = {
  title: proMarkkinatalous.election,
  description,
  alternates: { canonical: proMarkkinatalous.path },
  openGraph: {
    title: proMarkkinatalous.election,
    description,
    url: proMarkkinatalous.path,
    type: 'article',
    publishedTime: contentDates.proMarkkinatalous.published,
    images: [{ url: '/vaalikuva_rect.jpg', width: 853, height: 853, alt: 'Visa Pollari' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: proMarkkinatalous.election,
    description,
    images: ['/vaalikuva_rect.jpg'],
  },
} satisfies Metadata;

export default function ProMarkkinatalousPage() {
  return (
    <article className="w-full flex-1 bg-gray-50">
      <header className="bg-gray-950 px-4 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/vaalikonevastaukset"
            className="text-sm font-semibold text-blue-300 underline underline-offset-4"
          >
            Vaalikonevastaukset
          </Link>
          <h1 className="mt-6 text-4xl leading-tight font-black tracking-tight sm:text-6xl">
            {proMarkkinatalous.election}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-300">
            Tässä ovat hakemukseen antamani 15 vastausta. Asteikolla 1 vastaa väitettä A ja 5 väitettä B. Perustelut on
            kirjoitettu jälkikäteen tätä sivua varten.
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 sm:py-12 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <nav aria-labelledby="pro-markkinatalous-aiheet">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto">
            <h2 id="pro-markkinatalous-aiheet" className="text-lg font-bold text-gray-950">
              Aiheet
            </h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-gray-600">
              {proMarkkinatalousQuestions.map(({ id, topic }) => (
                <li key={id}>
                  <a href={`#${id}`} className="font-medium text-blue-800 hover:underline">
                    {topic}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <ol className="space-y-4">
          {proMarkkinatalousQuestions.map(({ id, topic, a, b, response, explanation }, index) => (
            <li key={id}>
              <section
                id={id}
                aria-labelledby={`${id}-otsikko`}
                className="scroll-mt-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-2">
                  <h2 id={`${id}-otsikko`} className="text-xl font-bold text-gray-950">
                    {index + 1}. {topic}
                  </h2>
                  <p className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-950">
                    Vastaukseni {response}
                  </p>
                </div>
                <div className="mt-4">
                  <AnswerStatements a={a} b={b} />
                </div>
                <div className="mt-5 border-t border-gray-200 pt-4">
                  <h3 className="font-bold text-gray-950">Perustelu</h3>
                  <p className="mt-1 text-base leading-7 text-gray-800">{explanation}</p>
                  <Link
                    href={`/vaalikonevastaukset#${answerAnchorId(topic, proMarkkinatalous)}`}
                    aria-label={`Katso vastaus vaalikonearkistossa: ${topic}`}
                    className="mt-3 inline-block text-sm font-semibold text-blue-800 hover:underline"
                  >
                    Vastaus arkistossa
                  </Link>
                </div>
              </section>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
