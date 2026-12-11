'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import NextLink from 'next/link';
import { Clapperboard, Film, Users, GraduationCap, Image as ImageIcon, Play } from 'lucide-react';

// Fill these in as materials arrive: set `href` (video link) / `image` (poster path).
const films = [
  { title: 'Passionnément confinées', duration: '9 min 34 s', href: '' },
  { title: 'Coronavirus entre douleur et espoir', duration: '10 min 19 s', href: '' },
];
const posters: { image?: string; title?: string }[] = [
  { image: '/images/atelier-description-ethnographique.jpg', title: 'La description ethnographique' },
  { image: '/images/atelier-lecture-ethnologique.jpg', title: 'Lecture ethnologique du film ethnographique' },
];

const analyses = [
  { key: 'india', image: '/images/film-india-matri-bhumi.jpg', href: '' },
  { key: 'nanook', image: '/images/film-nanook-criterion.jpg', href: '/cours#anthropologie-visuelle' },
];

export default function Pedagogy({ compact = false }: { compact?: boolean }) {
  const t = useTranslations('Pedagogy');
  const locale = useLocale();

  const Soon = ({ text }: { text: string }) => (
    <span className="text-xs text-gray-500 italic">{text}</span>
  );

  const Group = ({ icon: Icon, title, children, id, listClass = 'space-y-3' }: { icon: typeof Film; title: string; children: React.ReactNode; id?: string; listClass?: string }) => (
    <div id={id} className="scroll-mt-28 rounded-lg bg-offwhite-50 border border-gray-100 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-5 h-5 text-gold-500 flex-shrink-0" />
        <h4 className="font-semibold text-navy-900 text-sm leading-snug">{title}</h4>
      </div>
      <ul className={`${listClass} text-sm text-gray-700`}>{children}</ul>
    </div>
  );


  if (compact) {
    const cards = [
      { id: 'films', icon: Film, title: t('films') },
      { id: 'analyses', icon: Clapperboard, title: t('analyses') },
      { id: 'ateliers', icon: Users, title: t('workshops') },
    ];
    return (
      <section id="pedagogie" className="py-20 bg-offwhite-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">{t('title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('subtitle')}</p>
            <p className="mt-4 text-sm font-semibold text-gold-600">{t('master')}</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {cards.map(({ id, icon: Icon, title }, idx) => (
              <NextLink key={id} href={`/${locale}/realisations#${id}`} className="block">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 h-full hover:shadow-md hover:-translate-y-1 transition-all"
                >
                  <Icon className="w-8 h-8 text-gold-500 mb-4" />
                  <h3 className="text-lg font-semibold text-navy-900 mb-4">{title}</h3>
                  <span className="text-sm font-medium text-gold-600">{t('details')} →</span>
                </motion.div>
              </NextLink>
            ))}
          </div>
          <p className="text-center mt-6 text-sm">
            <NextLink href={`/${locale}/realisations#licence`} className="text-navy-700 hover:text-gold-600 font-medium">
              {t('licence')} →
            </NextLink>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="pedagogie" className={`${compact ? '' : 'pt-32'} py-20 bg-offwhite-50`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">{t('title')}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">{t('subtitle')}</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Master */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-8 h-8 text-gold-500" />
              <h3 className="text-xl font-bold text-navy-900">{t('master')}</h3>
            </div>
            <div className="space-y-4">
              <Group id="films" icon={Film} title={t('films')} listClass="grid gap-3 sm:grid-cols-2">
                {films.map((f) => (
                  <li key={f.title}>
                    <p className="font-medium text-navy-900">{f.title}</p>
                    <p className="text-xs text-gray-500 mb-1"><bdi dir="ltr">{f.duration}</bdi></p>
                    {f.href ? (
                      <a href={f.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-gold-600 hover:underline">
                        <Play className="w-3 h-3" /> {t('resource')}
                      </a>
                    ) : (
                      <Soon text={t('link_soon')} />
                    )}
                  </li>
                ))}
              </Group>

              <Group id="analyses" icon={Clapperboard} title={t('analyses')} listClass="grid gap-4 xl:grid-cols-2">
                {analyses.map(({ key, image, href }) => (
                  <li key={key} className="flex gap-4 rounded-lg bg-white border border-gray-100 p-3">
                    <a href={image} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 self-start">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image} alt={t(`analysisItems.${key}.poster`)} loading="lazy" className="w-24 sm:w-28 aspect-[2/3] object-cover rounded-md shadow-sm" />
                    </a>
                    <div className="min-w-0">
                      <p className="font-semibold text-navy-900 leading-snug"><bdi>{t(`analysisItems.${key}.title`)}</bdi></p>
                      <p className="text-xs text-gold-600 mt-1">{t(`analysisItems.${key}.meta`)}</p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">{t(`analysisItems.${key}.text`)}</p>
                      {href && (
                        <a href={`/${locale}${href}`} className="inline-flex items-center gap-1 mt-2 text-xs text-navy-700 font-medium hover:text-gold-600 hover:underline">
                          <Play className="w-3 h-3" /> {t('watch')}
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </Group>

              <Group id="ateliers" icon={Users} title={t('workshops')} listClass="grid grid-cols-2 gap-3 items-start">
                {posters.map((p, i) => (
                  <li key={i}>
                    {p.image ? (
                      <a href={p.image} target="_blank" rel="noopener noreferrer" className="block">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.image} alt={p.title} loading="lazy" className="w-full rounded-md shadow-sm hover:shadow-md transition-shadow" />
                      </a>
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-1 h-24 rounded-md border border-dashed border-gray-300 text-gray-400">
                        <ImageIcon className="w-5 h-5" />
                        <span className="text-xs">{t('poster')} {i + 1} — {t('soon')}</span>
                      </div>
                    )}
                  </li>
                ))}
              </Group>
            </div>
          </motion.div>

          {/* Licence */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-8 h-8 text-gold-500" />
              <h3 className="text-xl font-bold text-navy-900">{t('licence')}</h3>
            </div>
            <Group id="licence" icon={Users} title={t('theses')}>
              <li><Soon text={t('soon')} /></li>
            </Group>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
