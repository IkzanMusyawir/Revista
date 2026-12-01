const SLANG_MAP = {
  ga: 'tidak',
  gak: 'tidak',
  gk: 'tidak',
  ngga: 'tidak',
  nggak: 'tidak',
  enggak: 'tidak',
  tdk: 'tidak',
  tak: 'tidak',
  ndak: 'tidak',
  blm: 'belum',
  krg: 'kurang',
  jgn: 'jangan',
  bkn: 'bukan',
  bgt: 'banget',
  bgtt: 'banget',
  bgs: 'bagus',
  enk: 'enak',
  rmh: 'ramah',
  cpt: 'cepat',
  cepet: 'cepat',
  lmbt: 'lambat',
  mhl: 'mahal',
  mrh: 'murah',
  brsih: 'bersih',
  ktr: 'kotor',
  nyamn: 'nyaman',
  kcw: 'kecewa',
  mntp: 'mantap',
  mantul: 'mantap',
  std: 'standar',
  ok: 'oke',
  okay: 'oke',
  skali: 'sekali',
  bnyk: 'banyak',
  dikit: 'sedikit',
  sdkt: 'sedikit',
  sdh: 'sudah',
  udh: 'sudah',
  udah: 'sudah',
  dgn: 'dengan',
  yg: 'yang',
  utk: 'untuk',
  dr: 'dari',
  jg: 'juga',
  tp: 'tapi',
  tpi: 'tapi',
  krn: 'karena',
  karna: 'karena',
  rekomen: 'recommended',
  rekomend: 'recommended',
};

const NEGATION_WORDS = new Set(['tidak', 'bukan', 'belum', 'kurang', 'jangan', 'tanpa']);

const FILLER_AFTER_NEGATION = new Set(['terlalu', 'begitu', 'seberapa', 'sama', 'sekali', 'pernah']);

const STOPWORDS = new Set([
  'yang', 'di', 'ke', 'dari', 'ini', 'itu', 'dan', 'atau', 'untuk', 'pada', 'dengan',
  'adalah', 'karena', 'tapi', 'pun', 'juga', 'hanya', 'saja', 'aja', 'lagi', 'sudah',
  'akan', 'bisa', 'ada', 'apa', 'saya', 'aku', 'kami', 'kita', 'kamu', 'anda', 'dia',
  'mereka', 'gue', 'gua', 'nya', 'ku', 'mu', 'ya', 'kan', 'deh', 'dong', 'nih', 'tuh',
  'sih', 'kok', 'lah', 'kah', 'mah', 'namun', 'walaupun', 'meskipun', 'kalau', 'kalo',
  'saat', 'waktu', 'buat', 'bikin', 'sama', 'orang', 'orangnya', 'banget', 'sekali',
  'sangat', 'agak', 'terlalu', 'tempat', 'tempatnya', 'pelayanan', 'pelayanannya',
  'makanan', 'makanannya', 'minuman', 'minumannya', 'kasir', 'kasirnya', 'menu', 'menunya'
]);

export function tokenize(text) {
  const raw = (text || '')
    .toLowerCase()
    .replace(/(.)\1{2,}/g, '$1')
    .replace(/[^a-z0-9_\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => SLANG_MAP[w] || w);

  const tokens = [];
  for (let i = 0; i < raw.length; i++) {
    const w = raw[i];
    if (NEGATION_WORDS.has(w)) {
      let j = i + 1;
      while (j < raw.length && FILLER_AFTER_NEGATION.has(raw[j])) {
        j++;
      }
      if (j < raw.length && raw[j].length >= 2 && !NEGATION_WORDS.has(raw[j])) {
        tokens.push(`${w}_${raw[j]}`);
        i = j;
        continue;
      }
      continue;
    }
    if (w.length >= 2 && !STOPWORDS.has(w)) {
      tokens.push(w);
    }
  }
  return tokens;
}

export function classifySentiment(text, rating = 5, nbModel) {
  const tokens = tokenize(text);
  const knownTokens = tokens.filter((t) => nbModel.words[t]);

  if (knownTokens.length === 0) {
    if (rating >= 4) return { sentiment: 'Positif', confidence: 95 };
    if (rating <= 2) return { sentiment: 'Negatif', confidence: 95 };
    return { sentiment: 'Netral', confidence: 85 };
  }

  const priors =
    rating >= 4
      ? { Positif: 0.60, Netral: 0.25, Negatif: 0.15 }
      : rating <= 2
      ? { Positif: 0.15, Netral: 0.25, Negatif: 0.60 }
      : { Positif: 0.25, Netral: 0.50, Negatif: 0.25 };

  const classes = ['Positif', 'Negatif', 'Netral'];
  const logScores = {};

  classes.forEach((c) => {
    let logProb = Math.log(priors[c]);
    const key = c === 'Positif' ? 'p' : c === 'Negatif' ? 'n' : 'm';
    const totalW = nbModel.totalWords[c];

    knownTokens.forEach((t) => {
      const count = nbModel.words[t][key] || 0;
      logProb += Math.log((count + 1) / (totalW + nbModel.vocabSize));
    });
    logScores[c] = logProb;
  });

  let bestClass = 'Netral';
  let maxScore = -Infinity;
  classes.forEach((c) => {
    if (logScores[c] > maxScore) {
      maxScore = logScores[c];
      bestClass = c;
    }
  });

  const expScores = {};
  let expSum = 0;
  classes.forEach((c) => {
    const exp = Math.exp(logScores[c] - maxScore);
    expScores[c] = exp;
    expSum += exp;
  });

  const confidence = Math.min(99, Math.max(60, Math.round((expScores[bestClass] / expSum) * 100)));
  return { sentiment: bestClass, confidence };
}
