export type Topic='integer'|'fraction'|'linear'|'pythagoras'|'circle'|'probability'|'ratio'|'percent'|'power'|'statistics'|'volume'|'scale'|'root'|'function'|'sequence'|'inequality'|'system'|'translation';
export type Question={prompt:string;answer:string;explanation:string};
export function generate(topic:Topic,seed:number):Question{
if(!Number.isSafeInteger(seed)||seed<0)throw new Error('Invalid seed');
const a=seed%9+2,b=Math.floor(seed/9)%8+2;
switch(topic){
case 'integer':return {prompt:`-${a} + ${b} = ?`,answer:String(b-a),explanation:`Kurangi ${a} dari ${b}.`};
case 'fraction':return {prompt:`1/${a} + 1/${b} = ?`,answer:`${a+b}/${a*b}`,explanation:`Samakan penyebut menjadi ${a*b}.`};
case 'linear':return {prompt:`${a}x + ${b} = ${a*b+b}. Nilai x?`,answer:String(b),explanation:`Kurangi kedua ruas dengan ${b}, lalu bagi dengan ${a}.`};
case 'pythagoras':return {prompt:`Sisi siku-siku ${3*a} dan ${4*a}. Panjang hipotenusa?`,answer:String(5*a),explanation:'Gunakan akar jumlah kuadrat kedua sisi siku-siku.'};
case 'circle':return {prompt:`Jari-jari ${a}. Luas dalam satuan π?`,answer:String(a*a),explanation:'Luas = πr²; koefisien π adalah r².'};
case 'probability':return {prompt:`Ada ${a} bola merah dan ${b} bola biru. Peluang mengambil merah?`,answer:`${a}/${a+b}`,explanation:'Bagi jumlah bola merah dengan jumlah seluruh bola.'};
case 'ratio':return {prompt:`Jika ${a} buku berharga ${a*b} ribu rupiah, harga satu buku (ribu rupiah)?`,answer:String(b),explanation:"Bagi harga total dengan jumlah buku."};
case 'percent':return {prompt:`${a*10}% dari ${b*10} = ?`,answer:String(a*b),explanation:"Kalikan nilai dengan persentase dibagi 100."};
case 'power':return {prompt:`${a}² = ?`,answer:String(a*a),explanation:"Kalikan bilangan dengan dirinya sendiri."};
case 'statistics':return {prompt:`Rata-rata dari ${a}, ${a+b}, ${a+2*b}?`,answer:String(a+b),explanation:"Jumlahkan ketiga nilai lalu bagi tiga."};
case 'volume':return {prompt:`Balok berukuran ${a}, ${b}, 3. Volumenya?`,answer:String(a*b*3),explanation:"Kalikan panjang, lebar, dan tinggi."};
case 'scale':return {prompt:`Sisi ${a} diperbesar dengan faktor ${b}. Panjang baru?`,answer:String(a*b),explanation:"Kalikan panjang awal dengan faktor skala."};
case 'root':return {prompt:`√${a*a} = ?`,answer:String(a),explanation:"Akar kuadrat utama tidak negatif."};
case 'function':return {prompt:`f(x)=${a}x+${b}. f(3) = ?`,answer:String(3*a+b),explanation:"Substitusikan masukan ke rumus."};
case 'sequence':return {prompt:`${a}, ${a+b}, ${a+2*b}, ... Suku berikutnya = ?`,answer:String(a+3*b),explanation:"Tambahkan beda tetap."};
case 'inequality':return {prompt:`${a}x ≤ ${a*b}. Nilai bulat terbesar x = ?`,answer:String(b),explanation:"Bagi kedua ruas dengan koefisien positif."};
case 'system':return {prompt:`x+y=${a+b}, x−y=${a-b}. Nilai x = ?`,answer:String(a),explanation:"Jumlahkan persamaan lalu bagi dua."};
case 'translation':return {prompt:`Titik (${a},3) ditranslasi (${b},1). Absis baru = ?`,answer:String(a+b),explanation:"Tambahkan komponen horizontal."};
}}
export function recommendation(correct:number,total:number):'remedial'|'practice'|'enrichment'{if(!Number.isInteger(correct)||!Number.isInteger(total)||total<=0||correct<0||correct>total)throw new Error('Invalid score');return correct/total<0.6?'remedial':correct/total<0.8?'practice':'enrichment';}
