// Filmin dili: 'tr' (varsayılan) ya da 'en'. TEB_DIL ortam değişkeninden gelir; tarayıcı paketinde derleme anında sabitlenir (kontrol/tarayici.mjs).
// Türkçe yol olduğu gibi durur. İngilizcenin bütün metinleri ve yerleşim farkları ingilizce.js içindedir.
export const DIL = process.env.TEB_DIL === 'en' ? 'en' : 'tr';
/** Dile göre seçer: dilde(türkçesi, ingilizcesi) */
export const dilde = (tr, en) => DIL === 'en' ? en : tr;
