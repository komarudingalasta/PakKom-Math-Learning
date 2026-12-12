import type {CourseDraft} from './courseDraft';
import {SavedCourses} from './SavedCourses';
import {ClassManager} from './ClassManager';
import {CourseBuilder} from './CourseBuilder';
import {StudentManager} from './StudentManager';
import {useState} from 'react';
const menus=[['classes','Manajemen Kelas','Kelola kelas dan anggota'],['students','Manajemen Siswa','Pendaftaran dan daftar siswa'],['teachers','Manajemen Guru','Belum tersedia'],['courses','Materi Pembelajaran','Editor dan materi tersimpan'],['assessment','Evaluasi','Melalui materi terbit'],['reports','Laporan & Analitik','Belum tersedia']] as const;
type Page='home'|typeof menus[number][0];
export function StaffWorkspace({userId,role}:{userId:string;role:'admin'|'teacher'}){
 const [page,P]=useState<Page>('home'),[copy,C]=useState<CourseDraft|null>(null),[version,V]=useState(0),[editing,Edit]=useState(false);
 function go(p:Page){P(p);window.scrollTo(0,0)}
 return <main className="staff-shell"><section className="staff-heading"><small>{role==='admin'?'Administrator':'Guru'}</small><h1>{page==='home'?'Dashboard '+(role==='admin'?'Administrator':'Guru'):menus.find(m=>m[0]===page)?.[1]}</h1></section>
 {page==='home'&&<section className="staff-grid">{menus.filter(m=>role==='admin'||!['students','teachers'].includes(m[0])).map(([id,title,desc])=><button key={id} onClick={()=>go(id)}><strong>{title}</strong><small>{desc}</small></button>)}</section>}
 {page==='classes'&&<ClassManager userId={userId}/>}
 {page==='courses'&&<><div className="list-toolbar"><button onClick={()=>{if(editing)C(null);Edit(v=>!v)}}>{editing?'Tutup editor':'+ Materi'}</button></div>{editing?<CourseBuilder key={version} initialDraft={copy??undefined}/>:<SavedCourses userId={userId} onCopy={draft=>{C(draft);V(v=>v+1);Edit(true)}}/>}</>}
 {page==='assessment'&&<section><p>Evaluasi dapat dibuat dari materi yang sudah diterbitkan.</p><button onClick={()=>go('courses')}>Buka materi</button></section>}
 {page==='students'&&role==='admin'&&<StudentManager/>}
 {['teachers','reports'].includes(page)&&<section><p>Menu ini belum tersedia pada versi ini.</p></section>}
 <nav className="staff-nav" aria-label="Navigasi staf">{([['home','Beranda'],['classes','Kelas'],...(role==='admin'?[['students','Pengguna']]:[]),['courses','Materi']] as [Page,string][]).map(([id,label])=><button key={id} aria-current={page===id?'page':undefined} onClick={()=>go(id)}><span className="nav-symbol" aria-hidden="true">{id==='home'?'⌂':id==='classes'?'▦':id==='students'?'♙':'▤'}</span><span>{label}</span></button>)}</nav></main>
}