import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, BookOpen } from "lucide-react";
import rows from "./book.json";
import links from "./bookLinks.json";
import { syllabus } from "./study";

const ends = [112,237,350,467,590,700,802,917,1034,1064];
const sections = ["General principles & ANS","ANS, autacoids & respiratory","Respiratory & endocrine","Endocrine, peripheral nerves & CNS","CNS & cardiovascular","Cardiovascular, renal, blood & digestive","Digestive & antimicrobials","Infections & cancer","Cancer, miscellaneous & appendices","References & index"];
const parts = ends.map((end,i)=>({start:(ends[i-1]||0)+1,end,label:sections[i],id:i+1}));
const contents = rows.map(r=>({
  ...r, parts:parts.filter(p=>p.start<=r.end && p.end>=r.page),
  topics:syllabus.topics.filter(t=>links[t.id as keyof typeof links].includes(r.n))
}));
const href = (n:number)=>"#/book/"+n;
const key = "pharma.tripathi.reviewed";
function completed(){
  try {return contents.filter(r=>JSON.parse(localStorage.getItem(key)||"[]").includes(r.n)).map(r=>r.n)}
  catch {return [] as number[]}
}

export default function Book({route}:{route?:string}) {
  const [done,setDone]=useState(completed);
  const [query,setQuery]=useState("");
  const [unread,toggle]=useState(false);
  const r=contents.find(c=>String(c.n)===route);
  const part=parts.find(p=>"part-"+p.id===route);
  const index=part?.id===10;
  const items=contents.filter(c=>
    (!part||index||c.parts.includes(part)) && (!unread||!done.includes(c.n)) &&
    query.toLowerCase().trim().split(/\s+/).every(word=>
      [c.n,c.title,c.flow,c.contrast,c.q,c.a,...c.topics.map(t=>t.title)].join(" ").toLowerCase().includes(word)));
  if(index) items.sort((a,b)=>a.title.localeCompare(b.title));
  if(r) return <article className="bk" key={r.n}>
    <div className="book-links"><a href="#/book"><ArrowLeft/> Contents</a>
      {r.parts.map(p=><a key={p.id} href={"#/book/part-"+p.id}>Part {p.id} · pp. {Math.max(p.start,r.page)}–{Math.min(p.end,r.end)}</a>)}
    </div>
    <div className="bk-sheet">
      <b>TRIPATHI 8E　 /　 CHAPTER {r.n}</b>
      <h1>{r.title}</h1>
      <h2>How it works</h2>
      <p className="bk-flow">{r.flow}</p>
      <h2>Key distinction</h2><p>{r.contrast}</p>
      <div className="bk-test"><b>ACTIVE RECALL</b><p>{r.q}</p>
        <details><summary>Check your answer</summary><p>{r.a}</p></details>
      </div>
      {r.topics.length>0 && <><h2>Related syllabus lessons</h2>
        <div className="book-links">{r.topics.map(t=>{
          const c=syllabus.chapters.find(c=>c.id===t.chapter)!;
          return <a key={t.id} href={["#/study",c.system,c.id,t.id].join("/")}>{t.title} ↗</a>
        })}</div></>}
      <div className="book-links">
        <button aria-pressed={done.includes(r.n)} onClick={()=>{
          const next=done.includes(r.n)?done.filter(n=>n!==r.n):[...done,r.n];
          localStorage.setItem(key,JSON.stringify(next));setDone(next)
        }}><CheckCircle2/>{done.includes(r.n)?"Reviewed":"Mark reviewed"}</button>
        <a href={r.url} target="_blank" rel="noreferrer">Further reading ↗</a>
      </div>
      <small>Original exam revision notes · Independent clinical review pending</small>
    </div>
    <div className="bk-nav">
      <a href={r.n===1?"#/book":href(r.n-1)}><ArrowLeft/>{r.n===1?"Contents":contents[r.n-2].title}</a>
      <a href={r.n===71?"#/book/part-10":href(r.n+1)}>{contents[r.n]?.title||"Index"}<ArrowRight/></a>
    </div>
  </article>
  return <section className="bk">
    <b>K. D. TRIPATHI　 /　 8TH EDITION</b>
    <h1>Essentials of Medical Pharmacology</h1>
    <p>Chapter revision notes in printed order · {done.length} of 71 reviewed</p>
    <progress value={done.length} max={71} aria-label="Chapters reviewed"/>
    <div className="book-links">
      <a href="#/book" aria-current={!part}>All</a>
      {parts.map(p=><a key={p.id} aria-current={part===p} title={p.label} href={"#/book/part-"+p.id}>{p.id===10?"10 · Index":String(p.id).padStart(2,"0")}</a>)}
    </div>
    {part && <><h2>{part.label}</h2><small>PDF part {part.id} · pp. {part.start}–{part.end}</small></>}
    {index && <p>Part 10 contains references and the printed index. Browse this alphabetical chapter index or search across the notes.</p>}
    {part?.id===9 && <p>The main text ends on page 994. Solutions, appendices and bibliography are outside these notes.</p>}
    <div className="book-links">
      <input type="search" aria-label="Search book" placeholder="Search chapters, drugs or mechanisms" value={query} onChange={e=>setQuery(e.target.value)}/>
      <button aria-pressed={unread} onClick={()=>toggle(!unread)}>Unreviewed only</button>
    </div>
    <small role="status">{items.length} chapters · Chapters spanning two parts appear in both.</small>
    {!items.length && <div className="book-links"><a href="#/book" onClick={()=>{setQuery("");toggle(false)}}>Reset filters</a></div>}
    {items.map(c=><a className="bk-row" href={href(c.n)} key={c.n}>
      <b>{String(c.n).padStart(2,"0")}</b>
      <span>{c.title}<small>pp. {c.page}–{c.end}　·　Part {c.parts.map(p=>p.id).join(" / ")}</small></span>
      {done.includes(c.n)?<CheckCircle2 aria-label="Reviewed"/>:<BookOpen/>}
    </a>)}
  </section>
}
