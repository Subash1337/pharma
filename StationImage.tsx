import { useRef } from "react";
import { Maximize2, X } from "lucide-react";
import { questions } from "./study";
import "./viva.css";
const exhibits = import.meta.glob("./exhibits/*.jpg", {
  eager: true, import: "default", query: "?url",
}) as Record<string, string>;

export default function StationImage({ id }: { id: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const src=exhibits[`./exhibits/${id}.jpg`];
  const alt=questions.find(q=>q.id===id)?.exhibit ?? "Station exhibit";
  return <div className="station-figure">
    <button type="button" className="station-zoom" aria-label="Enlarge exhibit" title="Enlarge exhibit" onClick={()=>dialog.current?.showModal()}>
      <img className="station-exhibit" loading="lazy" src={src} alt={alt}/>
      <Maximize2 size={18}/>
    </button>
    <dialog ref={dialog} className="station-lightbox" aria-label="Station exhibit" onClick={()=>dialog.current?.close()}>
      <button type="button" aria-label="Close exhibit"><X/></button>
      <img loading="lazy" src={src} alt={alt}/>
    </dialog>
  </div>
}
