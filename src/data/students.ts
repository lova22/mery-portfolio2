export type Student = {
  id: string;
  name: string;
  degree: string;
  topic: string;
  years?: string;
  status?: string;
  faculty?: string;
  university?: string;
  abstract?: string;
  supervisors?: string[];
  keywords?: string[];
};

// Doctoral theses supervised by Dr. Youssoufi. `years` = first year of registration.
export const students: Student[] = [
  {
    id: 'el-abbadi-mohamed-amine',
    name: 'Mohamed Amine El Abbadi',
    topic: 'Socio-anthropologie des migrations subsahariennes : Mobilités, représentations, inclusion/exclusion',
    years: '2020/2021',
    degree: 'Doctorat',
    faculty: 'Faculté des Lettres et des Sciences humaines',
    university: 'Université Ibn Zohr, Agadir',
    supervisors: ['Dr. Meryem Youssoufi'],
  },
  {
    id: 'el-aouad-rachid',
    name: 'EL AOUAD Rachid',
    topic: 'Migrations et Médias : études comparatives, Réseaux, projets migratoires et parcours de vie',
    years: '2020/2021',
    degree: 'Doctorat',
    faculty: 'Faculté des Lettres et des Sciences humaines',
    university: 'Université Ibn Zohr, Agadir',
    supervisors: ['Dr. Meryem Youssoufi'],
  },
  {
    id: 'khebbi-jalal',
    name: 'Jalal Khebbi',
    topic: 'Diplomatie marocaine et question migratoire',
    years: '2021-2022',
    degree: 'Doctorat',
    faculty: 'Faculté des Lettres et des Sciences humaines',
    university: 'Université Ibn Zohr, Agadir',
    supervisors: ['Dr. Meryem Youssoufi'],
  },
  {
    id: 'ait-abbou-aicha',
    name: 'Aicha Ait Abbou',
    topic: 'Effets sociologiques des préparatifs de la Coupe du Monde et transformations urbaines et sociales des villes hôtes au Maroc',
    years: '2025-2026',
    degree: 'Doctorat',
    faculty: 'Faculté des Lettres et des Sciences humaines',
    university: 'Université Ibn Zohr, Agadir',
    supervisors: ['Dr. Meryem Youssoufi'],
  },
  {
    id: 'lehkim-hasna',
    name: 'Hasna Lehkim',
    topic: 'Migrations, Médias et réseautage',
    years: '2025-2026',
    degree: 'Doctorat',
    faculty: 'Faculté des Lettres et des Sciences humaines',
    university: 'Université Ibn Zohr, Agadir',
    supervisors: ['Dr. Meryem Youssoufi'],
  },
];
