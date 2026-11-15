'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ExternalLink, Play, Youtube, Facebook, Instagram, Video, FileText } from 'lucide-react';
import NextLink from 'next/link';
import { useLocale } from 'next-intl';
import { mediaItems, featuredMediaIds, type MediaType } from '@/data/media';

const getIcon = (type: MediaType, source: string) => {
  if (source.includes('YouTube')) return <Youtube className="w-5 h-5" />;
  if (source.includes('Facebook')) return <Facebook className="w-5 h-5" />;
  if (source.includes('Instagram')) return <Instagram className="w-5 h-5" />;
  if (type === 'video') return <Play className="w-5 h-5" />;
  if (type === 'article') return <FileText className="w-5 h-5" />;
  return <ExternalLink className="w-5 h-5" />;
};

export default function MediaSection({ showAll = false }: { showAll?: boolean }) {
  const t = useTranslations('Media');
  const locale = useLocale();
  const items = showAll ? mediaItems : mediaItems.filter((m) => featuredMediaIds.includes(m.id));

  return (
    <section id="media" className={`${showAll ? 'pt-32' : ''} py-20 bg-offwhite-50`}>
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

        <div className={`grid md:grid-cols-2 gap-8 ${showAll ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 overflow-hidden flex flex-col h-full"
            >
              {/* Media Preview/Embed Area */}
              <div className="aspect-video w-full bg-gray-100 relative group overflow-hidden">
                {item.embedUrl ? (
                   <iframe
                     src={item.embedUrl}
                     className="w-full h-full"
                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                     allowFullScreen
                     loading="lazy"
                   />
                ) : (
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="block w-full h-full relative">
                     <div className="absolute inset-0 flex items-center justify-center bg-black/5 group-hover:bg-black/10 transition-colors">
                        <div className="p-4 bg-white/90 rounded-full shadow-lg transform group-hover:scale-110 transition-transform">
                           {getIcon(item.type, item.source)}
                        </div>
                     </div>
                     {/* Fallback pattern for articles without thumbnails */}
                     <div className="w-full h-full bg-navy-50 flex items-center justify-center opacity-20">
                        <FileText className="w-16 h-16 text-navy-200" />
                     </div>
                  </a>
                )}
              </div>

              {/* Content Area */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                    {item.source}
                  </span>
                  <span className="text-xs text-gray-400">{item.date}</span>
                </div>
                
                <h3 className="text-lg font-bold text-navy-900 mb-3 line-clamp-2">
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold-600 transition-colors">
                    {item.title}
                  </a>
                </h3>

                <div className="mt-auto pt-4 border-t border-gray-50">
                   <a 
                     href={item.url} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="inline-flex items-center text-sm font-medium text-navy-700 hover:text-gold-600 transition-colors"
                   >
                     {t('view')} <ExternalLink className="w-4 h-4 ml-2" />
                   </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-12">
            <NextLink
              href={`/${locale}/medias`}
              className="inline-flex items-center px-6 py-3 rounded-xl border-2 border-navy-900 text-navy-900 hover:bg-navy-50 transition-colors font-medium"
            >
              {t('see_all')} →
            </NextLink>
          </div>
        )}
      </div>
    </section>
  );
}
