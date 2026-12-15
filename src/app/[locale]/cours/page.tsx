import { getTranslations, setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import { Download, Eye, BookOpen, Clapperboard } from 'lucide-react';

export function generateStaticParams() {
  return [{locale: 'en'}, {locale: 'fr'}, {locale: 'ar'}];
}

export default async function CoursPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Cours' });

  const anthroDriveId = "1Y8Mb3ULwA-9RZ7_hK1Q6iF2PxiR_dTWK";

  const categories = [
    {
      id: "urbaine",
      title: "علم الإجتماع الحضري - La sociologie urbaine",
      courses: [
        {
          id: 1,
          title: "علم الاجتماع الحضري -هناء محمد الجوهري -الموضوع",
          driveId: "1WZI1rVFiV9aJlf_r_Ww7dJg8xjYQrDvi"
        },
        {
          id: 2,
          title: "Thèorie علم الاجتماع الحضرية -السيد عبد العاطي السيد",
          driveId: "1EjN_24Wej3z2jeAsgDeGQz092-QdFhDT"
        },
        {
          id: 3,
          title: "La sociologie urbaine Stébé et Marchal- Ville Campagne",
          driveId: "1ACM3VE5ig4ow_SBfYReaJT5l-V3cqqQx"
        },
        {
          id: 4,
          title: "محمد ياسر الخواجة علم الاجتماع الحضري بين الرؤية والنظرية والتحليل",
          driveId: "1mism55V85Q1ddKKrNzeniplTjOPD1L2v"
        }
      ]
    },
    {
      id: "numerique",
      title: "السوسيولوجيا الرقمية - Sociologie numérique",
      courses: []
    },
    {
      id: "rurale",
      title: "السوسيولوجيا القروية - Sociologie rurale",
      courses: []
    }
  ];

  return (
    <main className="min-h-screen bg-offwhite-50">
      <Navbar />
      <div className="pt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6 relative inline-block">
            {t('title')}
            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gold-500 rounded-full"></span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
        
        <div className="space-y-16">
          {/* Anthropologie culturelle et sociale */}
          <div className="scroll-mt-24" id="anthropologie-culturelle">
            <div className="flex items-center gap-3 mb-8 border-b border-gray-200 pb-4">
              <BookOpen className="w-8 h-8 text-gold-500" />
              <h2 className="text-3xl font-bold text-navy-900" dir="auto">
                الأنثروبولوجيا الثقافية والاجتماعية - Anthropologie culturelle et sociale
              </h2>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="flex flex-col md:flex-row gap-8 p-6">
                <div className="relative w-full md:w-64 flex-shrink-0 aspect-[900/1316] rounded-lg overflow-hidden shadow-md bg-gray-100">
                  <Image
                    src="/images/courants-pensee-anthropologique.jpg"
                    alt={t('course_title')}
                    fill
                    sizes="(min-width: 768px) 256px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-navy-900 mb-1" dir="auto">{t('course_title')}</h3>
                  <p className="text-lg text-gray-700 mb-4" dir={t('course_alt_dir')} lang={t('course_alt_lang')}>{t('course_alt')}</p>
                  <p className="text-sm text-gray-600 mb-1"><span className="font-semibold">{t('l_subject')} :</span> {t('v_subject')}</p>
                  <p className="text-sm text-gray-600 mb-1"><span className="font-semibold">{t('l_support')} :</span> {t('v_support')}</p>
                  <p className="text-sm text-gray-600 mb-1"><span className="font-semibold">{t('l_semester')} :</span> {t('v_semester')}</p>
                  <p className="text-sm text-gray-600 mb-6"><span className="font-semibold">{t('l_faculty')} :</span> {t('v_faculty')}</p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={`https://drive.google.com/file/d/${anthroDriveId}/view`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-navy-900 text-white px-5 py-3 rounded-xl hover:bg-navy-800 transition-colors font-medium text-sm sm:text-base"
                    >
                      <Eye className="w-5 h-5" />
                      {t('read')}
                    </a>
                    <a
                      href={`https://drive.google.com/uc?export=download&id=${anthroDriveId}`}
                      className="flex items-center justify-center gap-2 border-2 border-navy-900 text-navy-900 px-5 py-3 rounded-xl hover:bg-navy-50 transition-colors font-medium text-sm sm:text-base"
                    >
                      <Download className="w-5 h-5" />
                      {t('download')}
                    </a>
                  </div>
                </div>
              </div>
              <div className="w-full h-[600px] bg-gray-50 border-t border-gray-100">
                {/* Google Drive PDF embed: read the handout directly on the site */}
                <iframe
                  src={`https://drive.google.com/file/d/${anthroDriveId}/preview`}
                  title={t('course_title')}
                  className="w-full h-full border-0"
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            {/* Recommended reading */}
            <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col sm:flex-row gap-6">
              <div className="relative w-32 flex-shrink-0 aspect-[376/531] rounded-md overflow-hidden shadow-md bg-gray-100">
                <Image
                  src="/images/anthropologie-culturelle-khatib.jpg"
                  alt="الأنثروبولوجيا الثقافية - محمد الخطيب"
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-600 mb-2">{t('ref_label')}</span>
                <h3 className="text-xl font-bold text-navy-900"><bdi lang="ar">الأنثروبولوجيا الثقافية</bdi></h3>
                {locale !== 'ar' && <p className="text-sm text-gray-600 italic mb-3">{t('book_title_tr')}</p>}
                <div className={`text-sm text-gray-600 space-y-1 mb-5 ${locale === 'ar' ? 'mt-3' : ''}`}>
                  <p><span className="font-semibold">{t('l_author')} :</span> <bdi>محمد الخطيب</bdi></p>
                  <p><span className="font-semibold">{t('l_publisher')} :</span> <bdi>دار علاء الدين</bdi></p>
                  <p><span className="font-semibold">{t('l_pages')} :</span> <bdi>21-28</bdi></p>
                </div>
                <a
                  href="https://kotobon.com/book/%D8%A7%D9%84%D8%A3%D9%86%D8%AB%D8%B1%D9%88%D8%A8%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7-%D8%A7%D9%84%D8%AB%D9%82%D8%A7%D9%81%D9%8A%D8%A9/TFJFS29JVW96R2ZmQ1lMTnZudFN0QT09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start border-2 border-navy-900 text-navy-900 px-5 py-2.5 rounded-xl hover:bg-navy-50 transition-colors font-medium text-sm"
                >
                  <BookOpen className="w-5 h-5" />
                  {t('book_cta')} ↗
                </a>
              </div>
            </div>
          </div>

          {/* Anthropologie visuelle */}
          <div className="scroll-mt-24" id="anthropologie-visuelle">
            <div className="flex items-center gap-3 mb-8 border-b border-gray-200 pb-4">
              <Clapperboard className="w-8 h-8 text-gold-500" />
              <h2 className="text-3xl font-bold text-navy-900" dir="auto">
                الأنثروبولوجيا البصرية - Anthropologie visuelle
              </h2>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-6">
              <h3 className="text-2xl font-bold text-navy-900 mb-1">Nanook of the North</h3>
              <p className="text-sm text-gray-600 mb-6">{t('film_subtitle')}</p>
              <div className="grid gap-8 md:grid-cols-[16rem_1fr] items-start">
                <div className="relative w-full max-w-xs mx-auto md:mx-0 aspect-[2/3] rounded-lg overflow-hidden shadow-md bg-gray-100">
                  <Image
                    src="/images/nanook-of-the-north.jpg"
                    alt={t('poster_alt')}
                    fill
                    sizes="(min-width: 768px) 256px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-md bg-black">
                    <iframe
                      src="https://www.youtube.com/embed/2RWHspo-5nY"
                      title="Nanook of the North"
                      className="absolute inset-0 w-full h-full border-0"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                      loading="lazy"
                    ></iframe>
                  </div>
                  <a
                    href="https://youtu.be/2RWHspo-5nY"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl border-2 border-navy-900 text-navy-900 hover:bg-navy-50 transition-colors font-medium text-sm"
                  >
                    <Eye className="w-5 h-5" />
                    {t('watch')}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {categories.map(category => (
            <div key={category.id} className="scroll-mt-24" id={category.id}>
              <div className="flex items-center gap-3 mb-8 border-b border-gray-200 pb-4">
                <BookOpen className="w-8 h-8 text-gold-500" />
                <h2 className="text-3xl font-bold text-navy-900">
                  {category.title}
                </h2>
              </div>
              
              {category.courses.length > 0 ? (
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-2">
                  {category.courses.map(course => (
                    <div key={course.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col">
                      <div className="p-6 pb-4">
                        <h3 className="text-xl font-bold text-navy-900 mb-2 line-clamp-2" dir="auto">
                          {course.title}
                        </h3>
                      </div>
                      
                      <div className="w-full h-[400px] bg-gray-50 border-t border-b border-gray-100">
                        {/* Google Drive PDF Embed */}
                        <iframe 
                          src={`https://drive.google.com/file/d/${course.driveId}/preview`} 
                          className="w-full h-full border-0" 
                          allow="autoplay"
                        ></iframe>
                      </div>

                      <div className="p-6 mt-auto bg-gray-50/50 flex gap-4">
                        <a 
                          href={`https://drive.google.com/file/d/${course.driveId}/view`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 bg-navy-900 text-white px-4 py-3 rounded-xl hover:bg-navy-800 transition-colors font-medium text-sm sm:text-base"
                        >
                          <Eye className="w-5 h-5" />
                          {t('read')}
                        </a>
                        <a 
                          href={`https://drive.google.com/uc?export=download&id=${course.driveId}`}
                          className="flex-1 flex items-center justify-center gap-2 border-2 border-navy-900 text-navy-900 px-4 py-3 rounded-xl hover:bg-navy-50 transition-colors font-medium text-sm sm:text-base"
                        >
                          <Download className="w-5 h-5" />
                          {t('download')}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
                  <p className="text-gray-500 font-medium">قريباً / Bientôt disponible</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
