export type Topic='integer'|'fraction'|'linear'|'pythagoras'|'circle'|'probability';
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
}}
export function recommendation(correct:number,total:number):'remedial'|'practice'|'enrichment'{if(!Number.isInteger(correct)||!Number.isInteger(total)||total<=0||correct<0||correct>total)throw new Error('Invalid score');return correct/total<0.6?'remedial':correct/total<0.8?'practice':'enrichment';}
