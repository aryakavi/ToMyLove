/**
 * Photo pool. `src` is optional on purpose:
 * drop a file into /public/photos/ and add `src: '/photos/name.jpg'` — the drawn
 * placeholder disappears and nothing else changes.
 *
 * `rotate` is hand-set, not random, so the wall never reshuffles between builds.
 * `tone` cycles the placeholder gradient so twelve blanks don't look identical.
 */
export type Tone = 'sage' | 'sky' | 'blush';

export interface Photo {
  id: string;
  src?: string;
  alt: string;
  caption: string;
  date: string;
  rotate: number;
  tone: Tone;
}

export const photos: Photo[] = [
  {
    id: 'p01',
    alt: 'Tempat yang selalu kita datangi',
    caption: 'tempat pertama',
    date: '2024-02-11',
    rotate: -2.4,
    tone: 'sage',
  },
  {
    id: 'p02',
    alt: 'Ketawa sampai lupa waktu',
    caption: 'ketawa sampe sakit perut',
    date: '2024-03-02',
    rotate: 1.8,
    tone: 'blush',
  },
  {
    id: 'p03',
    alt: 'Hujan di jalan pulang',
    caption: 'hujan, satu payung',
    date: '2024-04-19',
    rotate: -1.5,
    tone: 'sky',
  },
  {
    id: 'p04',
    alt: 'Kopi yang selalu kamu pesan',
    caption: 'kopi kamu, selalu',
    date: '2024-05-07',
    rotate: 2.6,
    tone: 'sage',
  },
  {
    id: 'p05',
    alt: 'Perjalanan pertama',
    caption: 'perjalanan pertama',
    date: '2024-06-23',
    rotate: -2.9,
    tone: 'blush',
  },
  {
    id: 'p06',
    alt: 'Foto blur yang kamu simpan',
    caption: 'blur tapi disimpan',
    date: '2024-07-14',
    rotate: 1.2,
    tone: 'sky',
  },
  {
    id: 'p07',
    alt: 'Makan malam larut',
    caption: 'makan jam sebelas',
    date: '2024-08-30',
    rotate: -2.1,
    tone: 'sage',
  },
  {
    id: 'p08',
    alt: 'Kamu tertidur di mobil',
    caption: 'tidur di mobil',
    date: '2024-09-12',
    rotate: 2.2,
    tone: 'blush',
  },
  {
    id: 'p09',
    alt: 'Sore di tempat yang sama',
    caption: 'sore yang sama',
    date: '2024-10-28',
    rotate: -1.1,
    tone: 'sky',
  },
  {
    id: 'p10',
    alt: 'Sehari yang biasa tapi diingat',
    caption: 'hari biasa, tapi diingat',
    date: '2024-11-16',
    rotate: 2.8,
    tone: 'sage',
  },
  {
    id: 'p11',
    alt: 'Pesan kamu yang aku simpan',
    caption: 'screenshot pesan kamu',
    date: '2025-01-04',
    rotate: -2.6,
    tone: 'blush',
  },
  {
    id: 'p12',
    alt: 'Rencana yang belum jalan',
    caption: 'rencana yang belum jalan',
    date: '2025-02-21',
    rotate: 1.6,
    tone: 'sky',
  },
];

/** Photos the home page can feature. */
export const heroPhoto = photos[0];
export const featured = [photos[1], photos[4], photos[9]];