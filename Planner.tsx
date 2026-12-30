import {useState,useEffect} from "react"
import {createRoot} from "react-dom/client"
import {Check,Copy,Flag,Bookmark,Timer,ClipboardList,ArrowRight,Sun,Moon} from "lucide-react"
import {questions,syllabus,papers,catalog,type Question} from "./study"
import {AnswerContent} from "./Answer"
import StationImage from "./StationImage"
import scenarios from "./scenarios.json"
import recall from "./answers/recall.txt?raw"
import "@fontsource-variable/manrope"
import "./planner.css"

const {chapters,topics,systems}=syllabus
type Item={id:string,chapter:string,topics:string[],prompt:string,kind:string,origin:string,answer?:string,source?:Question}
const topic=(id:string)=>topics.find(t=>t.id===id)!
function extra(t:string,prompt:string,answer:string,kind:string):Item{
 return {id:kind+"-"+t,chapter:topic(t).chapter,topics:[t],kind,origin:"Practice",prompt,answer}
}
const labels:Record<string,string>={ospe:"OSPE",scenario:"Case station",case:"Case",theory:"Theory",recall:"Recall",viva:"Viva",flash:"Quick check"}
const origins:Record<string,string>={adapted:"Adapted",historical:"Past paper",forecast:"Forecast",original:"Practice",mock:"Mock","last-day":"Revision"}
const bank:Item[]=[
 ...questions.map(q=>({...q,prompt:papers.occurrences.find(o=>o.questionId===q.id)?.original||q.prompt,source:q,origin:origins[q.origin]})),
 ...scenarios.map(s=>extra(s.topic,s.prompt,s.answer,"scenario")),
 ...recall.trim().split("\n").map(line=>{const [id,,p,a]=line.split("|");return extra(id,p,a,"flash")})
].sort((a,b)=>Number(b.origin==="Past paper")-Number(a.origin==="Past paper")||Object.keys(labels).indexOf(a.kind)-Object.keys(labels).indexOf(b.kind))
const station=(q:Item)=>["ospe","scenario"].includes(q.kind)
function section(q:Item){
 if(q.kind==="scenario")return "Clinical scenarios"
 if(!station(q))return ""
 if(q.source?.exhibitRequired)return q.id.startsWith("revision")?"Graphs & curves":"Photo spotters"
 if(/spot-|inventory|kit|labels|combination-label/.test(q.id))return "Drug identification"
 if(/prescri|p-drug|advert|weekly|antibiotic-review/.test(q.id))return "Prescribing"
 if(/communication|adherence|drops|quit|release|remedy/.test(q.id))return "Counselling"
 if(/level|monitor|tdm|induction|pulse/.test(q.id))return "Monitoring"
 return "Applied stations"
}
const groups:Record<string,(q:Item)=>boolean>={
 "Everything":()=>true,"OSPE":station,"Cases":q=>["scenario","case"].includes(q.kind),
 "Viva":q=>q.kind==="viva","Past papers":q=>q.origin==="Past paper",
 "Theory":q=>q.kind==="theory","Recall":q=>["flash","recall"].includes(q.kind)
}
const inChapter=(q:Item,c:string)=>!c||q.chapter===c||q.topics.some(t=>topic(t).chapter===c)
const pool=(c:string,t:string)=>bank.filter(q=>t?q.topics.includes(t):inChapter(q,c))
const count=(a:Item[],ids:string[])=>a.filter(q=>ids.includes(q.id)).length
const text=(q:Item)=>[q.prompt,...(q.source?.tasks||[]).map((t,i)=>i+1+". "+t.prompt+(t.marks!=null?" ["+t.marks+" marks]":"")),q.source?.exhibitRequired?"Exhibit: "+q.source.exhibit+" (attach the station image separately).":""].filter(Boolean).join("\n")
function Clip({value,label}:{value:string,label:string}){
 const [status,set]=useState("")
 return <><button onClick={async()=>{try{await navigator.clipboard.writeText(value);set("Copied");setTimeout(()=>set(""),1700)}catch{set("manual")}}}><Copy/>{status==="Copied"?status:label}</button>
 {status==="manual"&&<textarea aria-label="Select and copy" autoFocus readOnly onFocus={e=>e.target.select()} value={value}/>}</>
}
function Clock({seconds}:{seconds:number}){
 const [end,set]=useState(0),[left,tick]=useState(seconds)
 useEffect(()=>{if(!end)return;const i=setInterval(()=>{const n=Math.max(0,Math.ceil((end-Date.now())/1000));tick(n);if(!n)set(0)},250);return()=>clearInterval(i)},[end])
 return <button onClick={()=>{if(end||!left){set(0);tick(seconds)}else set(Date.now()+seconds*1000)}}><Timer/>{end?left+"s · Reset":left?"Start "+seconds+"s":"Time up · Reset"}</button>
}
function useList(name:string){
 const key="pharma."+name+".v1"
 const [ids,set]=useState<string[]>(()=>{try{const a=JSON.parse(localStorage[key]);return Array.isArray(a)?a:[]}catch{return []}})
 return {ids,add:(more:string[])=>{const merged=Array.from(new Set([...ids,...more]));localStorage[key]=JSON.stringify(merged);set(merged)},toggle:(id:string)=>{const a=ids.includes(id)?ids.filter(x=>x!==id):[...ids,id];localStorage[key]=JSON.stringify(a);set(a)}}
}
const route=(c="",t="")=>"#/questions/"+c+"/"+t
const types=["Past papers","OSPE","Viva"]
const link=(id:string,i:number,year="")=>route(id)+"/"+i+"/"+year
const yearsList=[...new Set(papers.occurrences.filter(o=>o.type==="board").map(o=>o.year))].sort()
const cards=chapters.map(ch=>{
 const bars=catalog.boardSeries(ch.id),list=pool(ch.id,"")
 const marks=bars.reduce((n,b)=>n+b.marks,0)
 return {ch,bars,marks,hits:bars.filter(b=>b.occurrences.length).length,
 counts:types.map(k=>list.filter(groups[k]).length)}
}).sort((a,b)=>b.hits-a.hits||b.marks-a.marks)
const maxMarks=Math.max(...cards.flatMap(a=>a.bars.map(b=>b.marks)))
const maxCount=Math.max(...cards.flatMap(a=>a.counts))
const totalMarks=cards.reduce((n,c)=>n+c.marks,0)
function Dashboard(){
 const [system,set]=useState("")
 return <>
 <div className="buttons overview">
 {types.map((k,i)=><a key={k} href={link("",i)}>{k} <b>{bank.filter(groups[k]).length}</b></a>)}
 <select aria-label="System" value={system} onChange={e=>set(e.target.value)}><option value="">All systems</option>{systems.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select>
 </div>
 <p>Choose a year for board questions and marks, or a coloured bar for the full question list. Past papers include internals. OSPE includes practice stations.</p>
 <div className="matrix">{cards.filter(a=>!system||a.ch.system===system).map(({ch,bars,hits,marks,counts})=>
 <article key={ch.id} className="chapter">
 <div className="meta"><b>{ch.priority}</b> · {hits}/{bars.length} board papers</div>
 <h2><a href={route(ch.id)}>{ch.title}</a></h2>
 <div className="years">{bars.map(b=><a key={b.year} aria-label={ch.title+" "+b.year+" · "+b.marks+" marks"} href={b.occurrences.length?link(ch.id,0,String(b.year)):undefined}>
 <b style={{height:b.marks?18+46*b.marks/maxMarks:4}}>{b.marks||""}</b>{String(b.year).slice(-2)}</a>)}</div>
 <p>{marks} board marks · {(100*marks/totalMarks).toFixed(1)}% of total</p>
 {types.map((k,i)=><a className="series" href={link(ch.id,i)} key={k}><span>{k}</span><i><em style={{width:counts[i]*100/maxCount+"%"}}/></i><b>{counts[i]}</b></a>)}
 </article>)}</div>
 <p>Years are shown in BS. Missing papers are omitted. Marks use the assigned chapter. Questions linked to several chapters can appear in each.</p>
 </>
}
function selected(hash:string){return types[Number(hash.split("/")[4]||-1)]||"Everything"}
function App(){
 const [hash,go]=useState(location.hash),[mode,select]=useState(selected(location.hash)),[year,pick]=useState(location.hash.split("/")[5]||""),[part,choose]=useState(""),[query,search]=useState(""),[limit,more]=useState(8),[filter,show]=useState("All"),[light,theme]=useState(localStorage.theme==="light")
 const reviewed=useList("reviewed"),saved=useList("saved"),difficult=useList("difficult")
 const [,view,x,y,z]=hash.split("/")
 const c=chapters.find(a=>a.id===(view==="study"?y:x))?.id||""
 const t=topics.find(a=>a.id===(view==="study"?z:y)&&a.chapter===c)?.id||""
 const coverage=!view||view==="coverage"||(view==="bank"&&!x)||view==="book"
 function reset(){pick("");select("Everything");choose("");search("");show("All");more(8)}
 useEffect(()=>{const change=()=>{go(location.hash);reset();select(selected(location.hash));pick(location.hash.split("/")[5]||"");scrollTo(0,0)};window.addEventListener("hashchange",change);return()=>window.removeEventListener("hashchange",change)},[])
 useEffect(()=>{document.documentElement.dataset.theme=light?"light":"dark";localStorage.theme=light?"light":"dark"},[light])
 useEffect(()=>{more(8)},[mode,part,query,filter])
 const all=pool(c,t),done=count(all,reviewed.ids)
 const filters:Record<string,(q:Item)=>boolean>={"All":()=>true,"Remaining":q=>!reviewed.ids.includes(q.id),"Planned":q=>saved.ids.includes(q.id),"Difficult":q=>difficult.ids.includes(q.id),"Reviewed":q=>reviewed.ids.includes(q.id)}
 const items=all.filter(q=>filters[filter](q)&&groups[mode](q)&&(!year||mode!=="Past papers"||papers.occurrences.some(o=>o.questionId===q.id&&(year===o.type||String(o.year)===year)))&&(!part||section(q)===part)&&query.trim().toLowerCase().split(/\s+/).every(w=>[text(q),q.origin,q.id,...q.topics.map(k=>topic(k).title)].join(" ").toLowerCase().includes(w)))
 const title=t?topic(t).title:chapters.find(a=>a.id===c)?.title||"All chapters"
 const prompt="Act as a TU first-year MBBS pharmacology examiner. Answer each numbered task briefly in exam order, give marking points, then ask two viva follow-ups. Flag missing information and distinguish local protocols from general principles.\n\n"
 return <>
 <header><div><strong><ClipboardList/> Pharma</strong><a href="#/bank" aria-current={coverage}>Chapters</a><a href={link("",0)} onClick={()=>{reset();select("Past papers")}} aria-current={!coverage&&mode==="Past papers"}>Past papers</a><a href={link("",1)} onClick={()=>{reset();select("OSPE")}}>OSPE</a><button aria-label="Toggle theme" onClick={()=>theme(!light)}>{light?<Moon/>:<Sun/>}</button></div></header>
 <main>
 <small>TU · IBMS I　 /　 PHARMACOLOGY</small>
 <h1>{coverage?"Past papers & OSPE":"Question bank"}</h1>
 {coverage?<Dashboard/>:<>
 <section className="hero">
 <div className="selectors"><label>Chapter<select value={c} onChange={e=>location.hash=route(e.target.value)}><option value="">All chapters</option>{systems.map(s=><optgroup label={s.title} key={s.id}>{chapters.filter(a=>a.system===s.id).map(a=><option value={a.id} key={a.id}>{a.title}</option>)}</optgroup>)}</select></label>
 <label>Topic<select value={t} onChange={e=>location.hash=e.target.value?route(topic(e.target.value).chapter,e.target.value):route(c)}><option value="">All topics</option>{topics.filter(a=>!c||a.chapter===c).map(a=><option key={a.id} value={a.id}>{a.title}</option>)}</select></label></div>
 <div className="between"><b>{done} / {all.length} reviewed</b><span>{Math.round(done*100/all.length)}%</span></div><progress value={done} max={all.length}/>
 <div className="buttons"><button className="primary" onClick={()=>{reset();select("OSPE");show("Remaining")}}>Practise remaining OSPE <ArrowRight/></button><button onClick={()=>{reset();show("Planned")}}><Bookmark/>My plan · {count(all,saved.ids)}</button></div>
 </section>
 <div className="buttons modes">{Object.keys(groups).map(k=><button key={k} aria-pressed={mode===k} onClick={()=>{select(k);pick("");choose("")}}>{k} <span>{all.filter(groups[k]).length}</span></button>)}</div>
 {mode==="Past papers"&&<div className="buttons papers">{["","board","internal",...yearsList.map(String)].map(v=><button key={v} aria-pressed={year===v} onClick={()=>{pick(v);more(8)}}>{v==="board"?"Board":v==="internal"?"Internal":v||"All papers"}</button>)}</div>}
 <div className="buttons"><input type="search" aria-label="Search questions" placeholder="Search questions, drugs or tasks" value={query} onChange={e=>search(e.target.value)}/>
 <select aria-label="OSPE section" value={part} onChange={e=>{pick("");choose(e.target.value);select("OSPE")}}><option value="">All OSPE sections</option>{[...new Set(all.filter(station).map(section))].map(k=><option key={k} value={k}>{k} ({all.filter(q=>section(q)===k).length})</option>)}</select>
 <select aria-label="Progress filter" value={filter} onChange={e=>show(e.target.value)}>{Object.keys(filters).map(k=><option key={k}>{k}</option>)}</select></div>
 <p>Case stations count in both OSPE and Cases. Everything lists each question once. Practice and forecast prompts are unofficial.</p>
 <div className="between"><h2>{items.length} questions</h2><div className="buttons">
 {items.some(q=>!saved.ids.includes(q.id)&&!reviewed.ids.includes(q.id))&&<button onClick={()=>saved.add(items.filter(q=>!reviewed.ids.includes(q.id)).map(q=>q.id))}>Plan all remaining ({items.filter(q=>!saved.ids.includes(q.id)&&!reviewed.ids.includes(q.id)).length})</button>}
 <button onClick={reset}>Clear filters</button></div></div>
 {items.length===0&&<p>No matches in {title}. Clear filters to see the full selection.</p>}
 {items.slice(0,limit).map(q=>{
 const years=papers.occurrences.filter(o=>o.questionId===q.id).map(o=>(o.year?"Board "+o.year+" BS":"Internal · "+o.paper)+" · Q"+o.label+(o.marks!=null?" · "+o.marks+" marks":"")).filter(Boolean)
 return <article key={hash+q.id}>
 <div className="between"><small>{labels[q.kind]}　/　{q.origin} {years.join(", ")} {section(q)&&" · "+section(q)}</small>{station(q)&&<Clock seconds={q.source?.durationSeconds||120}/>}</div>
 <h3>{q.prompt.replace(/ (\d+\. )/g,"\n$1")}</h3>
 {q.source?.exhibitRequired&&<StationImage id={q.id}/>}
 {q.source?.tasks&&<ol>{q.source.tasks.map((task,i)=><li key={i}>{task.prompt} {task.marks!=null&&<b>({task.marks})</b>}</li>)}</ol>}
 <div className="tags">{q.topics.map(k=><a key={k} href={route(topic(k).chapter,k)} onClick={reset}>{topic(k).title}</a>)}</div>
 <div className="buttons"><Clip label="Copy for chatbot" value={prompt+text(q)}/><Clip label="Question only" value={text(q)}/>
 {([[saved,"Plan",Bookmark],[difficult,"Difficult",Flag],[reviewed,"Reviewed",Check]] as const).map(([list,label,Icon])=><button key={label} aria-pressed={list.ids.includes(q.id)} onClick={()=>list.toggle(q.id)}><Icon/>{label}</button>)}</div>
 <Reveal item={q}/>
 </article>})}
 {limit<items.length&&<button className="primary" onClick={()=>more(limit+12)}>Show more · {items.length-limit} left</button>}
 </>}
 <footer>Exam practice only · Clinical review pending · Progress saved in this browser. Timers default to 120 seconds where no time is given.</footer>
 </main></>
}
function Reveal({item}:{item:Item}){
 const [open,set]=useState(false)
 return <details onToggle={e=>set(e.currentTarget.open)}><summary>Answer &amp; reasoning</summary>{open&&(item.source?<AnswerContent q={item.source}/>:<div className="answer-body">{item.answer}</div>)}</details>
}
createRoot(document.getElementById("root")!).render(<App/>)
