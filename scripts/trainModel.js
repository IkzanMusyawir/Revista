import fs from 'fs';
import path from 'path';
import { tokenize } from '../lib/sentiment.js';

const umkmDomainCorpus = [
  // ================= POSITIF =================
  { sentiment: 'Positif', text: 'pelayanan ramah cepat cekatan sopan barista kasir baik senyum menyambut hangat' },
  { sentiment: 'Positif', text: 'orang nya ramah enak makanannya bersih rapi wangi sejuk adem nyaman' },
  { sentiment: 'Positif', text: 'makanan enak lezat gurih nikmat mantap segar empuk hangat juara porsi kenyang' },
  { sentiment: 'Positif', text: 'kopi enak nikmat mantap aroma wangi gula aren creamy pas nagih favorit' },
  { sentiment: 'Positif', text: 'meja bersih higienis tertata rapi piring sendok garpu bersih kinclong' },
  { sentiment: 'Positif', text: 'harga murah terjangkau bersahabat sepadan kualitas hemat worth recommended' },
  { sentiment: 'Positif', text: 'barista ramah sopan informatif memberikan rekomendasi terbaik mantap' },
  { sentiment: 'Positif', text: 'potongan rambut rapi kapster berpengalaman teliti bersih wangi memuaskan' },
  { sentiment: 'Positif', text: 'pelayanan cepat tanpa antre kilat sigap tanggap profesional memuaskan' },
  { sentiment: 'Positif', text: 'suasana estetik aesthetic pencahayaan bagus playlist lagu enak nyaman betah' },
  { sentiment: 'Positif', text: 'toilet bersih wangi sabun tisu lengkap wastafel bersih terawat' },
  { sentiment: 'Positif', text: 'wifi kencang stabil ngebut colokan banyak nyaman laptopan nugas santai' },
  { sentiment: 'Positif', text: 'suka sekali puas belanja langganan pasti balik lagi wajib coba' },
  { sentiment: 'Positif', text: 'kasir senyum ramah menyapa menyambut hangat sopan menyenangkan' },
  { sentiment: 'Positif', text: 'pelayanan memuaskan istimewa top terbaik mantap keren bagus' },
  { sentiment: 'Positif', text: 'minuman segar manis pas cocok dingin menyegarkan mantap' },
  { sentiment: 'Positif', text: 'bumbu meresap daging empuk sambal pedas mantap porsi besar kenyang' },
  { sentiment: 'Positif', text: 'parkir luas aman petugas parkir ramah membantu tertib' },
  { sentiment: 'Positif', text: 'ac dingin sejuk adem ruangan nyaman tenang bersih tidak berisik' },
  { sentiment: 'Positif', text: 'packaging rapi aman bersih tidak tumpah pengiriman cepat tepat' },
  { sentiment: 'Positif', text: 'laundry bersih wangi setrika rapi licin tepat waktu memuaskan' },
  { sentiment: 'Positif', text: 'dokter ramah menjelaskan detail teliti sabar perawat baik cepat' },
  { sentiment: 'Positif', text: 'produk asli berkualitas bagus awet tahan lama sesuai deskripsi' },
  { sentiment: 'Positif', text: 'respon cepat admin ramah membantu solusi terbaik memuaskan' },
  { sentiment: 'Positif', text: 'good great best nice love awesome amazing perfect delicious friendly clean cozy fast' },
  { sentiment: 'Positif', text: 'terima kasih makasih sukses selalu pertahankan kualitas terbaik' },
  { sentiment: 'Positif', text: 'tidak mengecewakan tidak mahal tidak lama tidak buruk sangat memuaskan' },
  { sentiment: 'Positif', text: 'ramah enak bagus mantap bersih cepat nyaman puas suka recommended oke' },
  { sentiment: 'Positif', text: 'ramah enak bagus mantap bersih cepat nyaman puas suka recommended oke' },
  { sentiment: 'Positif', text: 'staff sangat membantu sopan senyum manis pelayanan juara' },

  // ================= NEGATIF =================
  { sentiment: 'Negatif', text: 'jutek judes ketus cuek masam sinis sombong galak songong tidak ramah' },
  { sentiment: 'Negatif', text: 'kasir jutek judes galak cuek sinis tidak sopan kasar kurang ajar' },
  { sentiment: 'Negatif', text: 'meja kotor berminyak banyak piring kotor belum dilap bau sisa makanan jorok dekil' },
  { sentiment: 'Negatif', text: 'pelayanan lambat lelet parah pesanan lama keluar nunggu antri berjam jam' },
  { sentiment: 'Negatif', text: 'makanan dingin hambar asin keasinan amis basi bau tengik gosong mentah' },
  { sentiment: 'Negatif', text: 'antrean panjang tidak tertib staf malas tidak peduli lamban lemot mengecewakan' },
  { sentiment: 'Negatif', text: 'tempat sempit panas gerah pengap berisik bising kumuh tidak nyaman' },
  { sentiment: 'Negatif', text: 'toilet bau pesing kotor becek tidak ada air jorok bau apek' },
  { sentiment: 'Negatif', text: 'wifi lemot mati putus terus colokan tidak berfungsi rusak mati' },
  { sentiment: 'Negatif', text: 'kecewa parah jelek buruk kapok nyesel menyesal rugi buang uang mengecewakan' },
  { sentiment: 'Negatif', text: 'porsi sedikit pelit harga kemahalan mahal tidak sebanding rugi' },
  { sentiment: 'Negatif', text: 'staf kasar kurang ajar tidak profesional pelayanan mengecewakan sombong' },
  { sentiment: 'Negatif', text: 'pesanan salah tertukar pelayan tidak mau minta maaf cuek' },
  { sentiment: 'Negatif', text: 'lantai licin kotor meja berdebu banyak lalat kecoa mengganggu jorok' },
  { sentiment: 'Negatif', text: 'tidak enak tidak ramah tidak bersih tidak nyaman tidak sopan tidak puas' },
  { sentiment: 'Negatif', text: 'kurang enak kurang ramah kurang bersih kurang nyaman kurang cepat kurang sopan' },
  { sentiment: 'Negatif', text: 'tidak bagus tidak mantap tidak cepat tidak wangi tidak segar tidak layak tidak recommended' },
  { sentiment: 'Negatif', text: 'belum matang belum bersih daging keras alot lembek pahit kecut' },
  { sentiment: 'Negatif', text: 'kopi encer pahit gosong terlalu manis kemanisan dingin tidak enak' },
  { sentiment: 'Negatif', text: 'zonk sampah ampas ancur hancur gagal total parah sekali' },
  { sentiment: 'Negatif', text: 'bocor pecah retak rusak kusam usang lengket kotor berkarat' },
  { sentiment: 'Negatif', text: 'bad worst terrible horrible rude slow dirty cold disappointed' },
  { sentiment: 'Negatif', text: 'anjing bego tolol bangsat anjir brengsek bodoh goblok' },
  { sentiment: 'Negatif', text: 'kapok kecewa buruk jelek kotor bau lambat lelet jutek kasar mahal rugi' },
  { sentiment: 'Negatif', text: 'kapok kecewa buruk jelek kotor bau lambat lelet jutek kasar mahal rugi' },
  { sentiment: 'Negatif', text: 'menunggu terlalu lama makanan sudah dingin baru datang kecewa' },
  { sentiment: 'Negatif', text: 'pelayanannya lambat dan tidak ramah sama sekali' },
  { sentiment: 'Negatif', text: 'rasa makanannya aneh bau amis kurang matang' },
  { sentiment: 'Negatif', text: 'tempatnya kotor banyak sampah bau tidak sedap' },
  { sentiment: 'Negatif', text: 'mahal tapi kualitas buruk tidak sesuai ekspektasi' },

  // ================= NETRAL =================
  { sentiment: 'Netral', text: 'rasa biasa standar seperti lainnya umumnya lumayan cukup' },
  { sentiment: 'Netral', text: 'pelayanan cukup standar wajar tidak istimewa biasa cukup' },
  { sentiment: 'Netral', text: 'tempat lumayan nongkrong sebentar duduk rehat biasa' },
  { sentiment: 'Netral', text: 'harga standar umum pasaran sesuai lokasi porsi sedang' },
  { sentiment: 'Netral', text: 'tidak buruk tidak istimewa sedang lumayan cukup oke' },
  { sentiment: 'Netral', text: 'menu lumayan lengkap pilihan variasi cukup memadai biasa' },
  { sentiment: 'Netral', text: 'kopi standar tempat lumayan biasa tidak spesial' },
  { sentiment: 'Netral', text: 'biasa standar lumayan cukup sedang wajar normal rata' },
  { sentiment: 'Netral', text: 'biasa standar lumayan cukup sedang wajar normal rata' },
  { sentiment: 'Netral', text: 'suasana normal saja tidak ramai tidak sepi cukup oke' },
  { sentiment: 'Netral', text: 'pelayanan wajar standar pada umumnya tidak spesial' },
  { sentiment: 'Netral', text: 'porsi sedang rasa standar harga pasaran lumayan' },
  { sentiment: 'Netral', text: 'untuk sekadar singgah sebentar cukup memadai' },
  { sentiment: 'Netral', text: 'variasi menu standar seperti kafe biasanya' },
  { sentiment: 'Netral', text: 'tidak jelek tapi tidak spesial biasa saja' },
  { sentiment: 'Netral', text: 'cukup baik namun masih standar saja' },
  { sentiment: 'Netral', text: 'lumayan lah untuk harga segitu standar' },
  { sentiment: 'Netral', text: 'rasanya rata rata standar umum' },
  { sentiment: 'Netral', text: 'pelayanan normal standar cukup memadai' },
  { sentiment: 'Netral', text: 'tempat duduk lumayan nyaman untuk sebentar' },
];

const wordCounts = { Positif: {}, Negatif: {}, Netral: {} };
const docCounts = { Positif: 0, Negatif: 0, Netral: 0 };
const totalWords = { Positif: 0, Negatif: 0, Netral: 0 };
const vocabSet = new Set();

umkmDomainCorpus.forEach(({ text, sentiment }) => {
  docCounts[sentiment] += 1;
  tokenize(text).forEach((w) => {
    wordCounts[sentiment][w] = (wordCounts[sentiment][w] || 0) + 1;
    totalWords[sentiment] += 1;
    vocabSet.add(w);
  });
});

const vocabulary = {};
for (const word of vocabSet) {
  vocabulary[word] = {
    p: wordCounts.Positif[word] || 0,
    n: wordCounts.Negatif[word] || 0,
    m: wordCounts.Netral[word] || 0,
  };
}

const trainedModel = {
  version: '4.0.0',
  dataset: 'Balanced Indonesian UMKM & Service Review Corpus with Negation Bigrams',
  sources: {
    umkmPositif: docCounts.Positif,
    umkmNegatif: docCounts.Negatif,
    umkmNetral: docCounts.Netral,
  },
  totalDocs: umkmDomainCorpus.length,
  docCounts,
  totalWords,
  vocabSize: Object.keys(vocabulary).length,
  words: vocabulary,
};

fs.writeFileSync(path.resolve('src/data/sentimentModel.json'), JSON.stringify(trainedModel));
console.log(
  `Model v${trainedModel.version}: ${docCounts.Positif} Positif, ${docCounts.Negatif} Negatif, ${docCounts.Netral} Netral, ${trainedModel.vocabSize} kata.`
);
