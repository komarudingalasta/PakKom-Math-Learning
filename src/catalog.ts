import type {Topic} from './questions';
export type Lesson={id:string;grade:7|8|9;semester:1|2;title:string;objective:string;concept:string;example:string;topic:Topic};
export const lessons:Lesson[]=[
{id:'7-1-int',grade:7,semester:1,title:'Bilangan bulat',objective:'Menjumlahkan bilangan bertanda',concept:'Bilangan negatif berada di kiri nol. Menambah bilangan positif berarti bergerak ke kanan.',example:'−5 + 8 = 3.',topic:'integer'},
{id:'7-2-frac',grade:7,semester:2,title:'Pecahan',objective:'Menjumlahkan pecahan berbeda penyebut',concept:'Samakan penyebut sebelum menjumlahkan pembilang.',example:'1/2 + 1/3 = 5/6.',topic:'fraction'},
{id:'8-1-linear',grade:8,semester:1,title:'Persamaan linear',objective:'Menentukan variabel',concept:'Lakukan operasi sama pada kedua ruas.',example:'3x + 2 = 14, sehingga x = 4.',topic:'linear'},
{id:'8-2-pyth',grade:8,semester:2,title:'Pythagoras',objective:'Menghitung hipotenusa',concept:'Kuadrat hipotenusa adalah jumlah kuadrat kedua sisi siku-siku.',example:'Sisi 6 dan 8 menghasilkan hipotenusa 10.',topic:'pythagoras'},
{id:'9-1-circle',grade:9,semester:1,title:'Lingkaran',objective:'Menghitung luas',concept:'Luas = πr².',example:'Jika r = 7, luas = 49π.',topic:'circle'},
{id:'9-2-prob',grade:9,semester:2,title:'Peluang',objective:'Menghitung peluang sederhana',concept:'Untuk hasil sama mungkin, bagi jumlah hasil yang diinginkan dengan seluruh hasil.',example:'3 bola merah dari 5 bola memberi peluang 3/5.',topic:'probability'}];