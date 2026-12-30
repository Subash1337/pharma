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
 ...questions.map(q=>({...q,source:q,origin:origins[q.origin]})),
 ...scenarios.map(s=>extra(s.topic,s.prompt,s.answer,"scenario")),
 ...recall.trim().split("\n").map(line=>{const [id,,p,a]=line.split("|");return extra(id,p,a,"flash")})
].sort((a,b)=>Object.keys(labels).indexOf(a.kind)-Object.keys(labels).indexOf(b.kind))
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
const route=(c="",t="")=>"#/bank/"+c+"/"+t
function App(){
 const [hash,go]=useState(location.hash),[mode,select]=useState("Everything"),[part,choose]=useState(""),[query,search]=useState(""),[limit,more]=useState(8),[filter,show]=useState("All"),[light,theme]=useState(localStorage.theme==="light")
 const reviewed=useList("reviewed"),saved=useList("saved"),difficult=useList("difficult")
 const [,view,x,y,z]=hash.split("/")
 const c=chapters.find(a=>a.id===(view==="study"?y:x))?.id||""
 const t=topics.find(a=>a.id===(view==="study"?z:y)&&a.chapter===c)?.id||""
 const coverage=view==="coverage"
 function reset(){select("Everything");choose("");search("");show("All");more(8)}
 useEffect(()=>{const change=()=>{go(location.hash);reset();scrollTo(0,0)};window.addEventListener("hashchange",change);return()=>window.removeEventListener("hashchange",change)},[])
 useEffect(()=>{document.documentElement.dataset.theme=light?"light":"dark";localStorage.theme=light?"light":"dark"},[light])
 useEffect(()=>{more(8)},[mode,part,query,filter])
 const all=pool(c,t),done=count(all,reviewed.ids)
 const filters:Record<string,(q:Item)=>boolean>={"All":()=>true,"Remaining":q=>!reviewed.ids.includes(q.id),"Planned":q=>saved.ids.includes(q.id),"Difficult":q=>difficult.ids.includes(q.id),"Reviewed":q=>reviewed.ids.includes(q.id)}
 const items=all.filter(q=>filters[filter](q)&&groups[mode](q)&&(!part||section(q)===part)&&query.trim().toLowerCase().split(/\s+/).every(w=>[text(q),q.origin,q.id,...q.topics.map(k=>topic(k).title)].join(" ").toLowerCase().includes(w)))
 const title=t?topic(t).title:chapters.find(a=>a.id===c)?.title||"All chapters"
 const prompt="Act as a TU first-year MBBS pharmacology examiner. Answer each numbered task briefly in exam order, give marking points, then ask two viva follow-ups. Flag missing information and distinguish local protocols from general principles.\n\n"
 return <>
 <header><div><strong><ClipboardList/> Pharma</strong><a href="#/bank" aria-current={!coverage} onClick={reset}>Question bank</a><a href="#/coverage" aria-current={coverage}>Coverage</a><button aria-label="Toggle theme" onClick={()=>theme(!light)}>{light?<Moon/>:<Sun/>}</button></div></header>
 <main>
 <small>TU · IBMS I　 /　 PHARMACOLOGY</small>
 <h1>{coverage?"Chapter coverage":"OSPE planner"}</h1>
 {coverage?<><p>Board marks count each paper entry once in its assigned chapter. Years show past appearances. Linked questions can appear in multiple chapters. Progress counts unique questions in each selection.</p>
 {systems.map(s=><section key={s.id}><h2>{s.title}</h2>{chapters.filter(a=>a.system===s.id).map(ch=>{
 const list=pool(ch.id,""),bars=catalog.boardSeries(ch.id),n=count(list,reviewed.ids),marks=bars.reduce((sum,b)=>sum+b.marks,0)
 const total=chapters.flatMap(a=>catalog.boardSeries(a.id)).reduce((sum,b)=>sum+b.marks,0)
 return <a className="row" href={route(ch.id)} key={ch.id}><div><strong>{ch.title}</strong><p>{list.filter(station).length} OSPE · {list.filter(groups.Cases).length} cases · {list.filter(groups.Viva).length} viva</p><small>{marks} board marks ({total?(100*marks/total).toFixed(1):0}%) · {bars.filter(b=>b.occurrences.length).length}/{bars.length} years</small></div><div>{n}/{list.length} reviewed<progress value={n} max={list.length}/></div><ArrowRight/></a>
 })}</section>)}</>:<>
 <section className="hero">
 <div className="selectors"><label>Chapter<select value={c} onChange={e=>location.hash=route(e.target.value)}><option value="">All chapters</option>{systems.map(s=><optgroup label={s.title} key={s.id}>{chapters.filter(a=>a.system===s.id).map(a=><option value={a.id} key={a.id}>{a.title}</option>)}</optgroup>)}</select></label>
 <label>Topic<select value={t} onChange={e=>location.hash=e.target.value?route(topic(e.target.value).chapter,e.target.value):route(c)}><option value="">All topics</option>{topics.filter(a=>!c||a.chapter===c).map(a=><option key={a.id} value={a.id}>{a.title}</option>)}</select></label></div>
 <div className="between"><b>{done} / {all.length} reviewed</b><span>{Math.round(done*100/all.length)}%</span></div><progress value={done} max={all.length}/>
 <div className="buttons"><button className="primary" onClick={()=>{reset();select("OSPE");show("Remaining")}}>Practise remaining OSPE <ArrowRight/></button><button onClick={()=>{reset();show("Planned")}}><Bookmark/>My plan · {count(all,saved.ids)}</button></div>
 </section>
 <div className="buttons modes">{Object.keys(groups).map(k=><button key={k} aria-pressed={mode===k} onClick={()=>{select(k);choose("")}}>{k} <span>{all.filter(groups[k]).length}</span></button>)}</div>
 <div className="buttons"><input type="search" aria-label="Search questions" placeholder="Search questions, drugs or tasks" value={query} onChange={e=>search(e.target.value)}/>
 <select aria-label="OSPE section" value={part} onChange={e=>{choose(e.target.value);select("OSPE")}}><option value="">All OSPE sections</option>{[...new Set(all.filter(station).map(section))].map(k=><option key={k} value={k}>{k} ({all.filter(q=>section(q)===k).length})</option>)}</select>
 <select aria-label="Progress filter" value={filter} onChange={e=>show(e.target.value)}>{Object.keys(filters).map(k=><option key={k}>{k}</option>)}</select></div>
 <p>Case stations count in both OSPE and Cases. Everything lists each question once. Practice and forecast prompts are unofficial.</p>
 <div className="between"><h2>{items.length} questions</h2><div className="buttons">
 {items.some(q=>!saved.ids.includes(q.id)&&!reviewed.ids.includes(q.id))&&<button onClick={()=>saved.add(items.filter(q=>!reviewed.ids.includes(q.id)).map(q=>q.id))}>Plan all remaining ({items.filter(q=>!saved.ids.includes(q.id)&&!reviewed.ids.includes(q.id)).length})</button>}
 <button onClick={reset}>Clear filters</button></div></div>
 {items.length===0&&<p>No matches in {title}. Clear filters to see the full selection.</p>}
 {items.slice(0,limit).map(q=>{
 const years=papers.occurrences.filter(o=>o.questionId===q.id).map(o=>o.year||o.paper).filter(Boolean)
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
