import type {CourseDraft} from './courseDraft';
import {SavedCourses} from './SavedCourses';
import {ClassManager} from './ClassManager';
import {CourseBuilder} from './CourseBuilder';
import {useState} from 'react';
const menus=[['classes','Manajemen Kelas','Kelola kelas dan anggota'],['students','Manajemen Siswa','Belum tersedia'],['teachers','Manajemen Guru','Belum tersedia'],['courses','Materi Pembelajaran','Editor dan materi tersimpan'],['assessment','Evaluasi','Melalui materi terbit'],['reports','Laporan & Analitik','Belum tersedia']] as const;
type Page='home'|typeof menus[number][0];
export function StaffWorkspace({userId,role}:{userId:string;role:'admin'|'teacher'}){
 const [page,P]=useState<Page>('home'),[copy,C]=useState<CourseDraft|null>(null),[version,V]=useState(0);
 function go(p:Page){P(p);window.scrollTo(0,0)}
 return <main className="staff-shell"><section className="staff-heading"><small>{role==='admin'?'Administrator':'Guru'}</small><h1>{page==='home'?'Dashboard '+(role==='admin'?'Administrator':'Guru'):menus.find(m=>m[0]===page)?.[1]}</h1>{page!=='home'&&<button onClick={()=>go('home')}>Kembali ke dashboard</button>}</section>
 {page==='home'&&<section className="staff-grid">{menus.filter(m=>role==='admin'||!['students','teachers'].includes(m[0])).map(([id,title,desc])=><button key={id} onClick={()=>go(id)}><strong>{title}</strong><small>{desc}</small></button>)}</section>}
 {page==='classes'&&<ClassManager userId={userId}/>}
 <div hidden={page!=='courses'}>{page==='courses'&&<><CourseBuilder key={version} initialDraft={copy??undefined}/><SavedCourses userId={userId} onCopy={draft=>{C(draft);V(v=>v+1)}}/></>}</div>
 {page==='assessment'&&<section><p>Evaluasi dapat dibuat dari materi yang sudah diterbitkan.</p><button onClick={()=>go('courses')}>Buka materi</button></section>}
 {['students','teachers','reports'].includes(page)&&<section><p>Menu ini belum tersedia pada versi ini.</p></section>}
 <nav className="staff-nav" aria-label="Navigasi staf">{([['home','Beranda'],['classes','Kelas'],...(role==='admin'?[['students','Pengguna']]:[]),['courses','Materi']] as [Page,string][]).map(([id,label])=><button key={id} aria-current={page===id?'page':undefined} onClick={()=>go(id)}>{label}</button>)}</nav></main>
}