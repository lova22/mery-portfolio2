'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { GraduationCap, Image as ImageIcon, FileText } from 'lucide-react';

// Add entries here as materials arrive (title + optional image/link).
type Item = { title: string; href?: string; image?: string };

const blocks: { key: 'master' | 'posters' | 'theses'; icon: typeof GraduationCap; items: Item[] }[] = [
  { key: 'master', icon: GraduationCap, items: [] },
  { key: 'posters', icon: ImageIcon, items: [] },
  { key: 'theses', icon: FileText, items: [] },
];

export default function Pedagogy() {
  const t = useTranslations('Pedagogy');

  return (
    <section id="pedagogie" className="py-20 bg-offwhite-50">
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

        <div className="grid md:grid-cols-3 gap-8">
          {blocks.map(({ key, icon: Icon, items }, idx) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col"
            >
              <Icon className="w-8 h-8 text-gold-500 mb-4" />
              <h3 className="text-lg font-semibold text-navy-900 mb-4">{t(key)}</h3>
              {items.length > 0 ? (
                <ul className="space-y-2 text-sm text-gray-700">
                  {items.map((it) => (
                    <li key={it.title}>
                      {it.href ? (
                        <a href={it.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold-600 underline-offset-2 hover:underline">
                          {it.title}
                        </a>
                      ) : (
                        it.title
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500 italic mt-auto">{t('soon')}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
