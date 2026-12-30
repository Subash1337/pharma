import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Pill, Mic, X } from "lucide-react";
import "./revision-tools.css";

const Drugs = lazy(() => import("./Drugs"));
const Viva = lazy(() => import("./Viva"));

export default function RevisionTools() {
  const [tool, setTool] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!tool) return;
    const node = dialog.current!;
    node.showModal();
    node.scrollTop = 0;
    const close = () => node.close();
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, [tool]);
  return (
    <>
      {["Drug of choice", "OSPE & Viva"].map((name, i) => (
        <button
          className="control"
          key={name}
          aria-haspopup="dialog"
          onClick={() => setTool(name)}
        >
          {i ? <Mic size={17} /> : <Pill size={17} />}
          {name}
        </button>
      ))}
      {createPortal(
        <dialog
          className="resource-dialog"
          aria-label={tool}
          ref={dialog}
          onClose={() => setTool("")}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <div>
            <div className="resource-heading">
              <strong>{tool}</strong>
              <button
                className="control"
                aria-label="Close resource"
                onClick={() => dialog.current?.close()}
              >
                <X size={18} />
              </button>
            </div>
            <div className="resource-body">
              <Suspense fallback="Loading revision material…">
                {tool && (tool === "OSPE & Viva" ? <Viva /> : <Drugs />)}
              </Suspense>
            </div>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}
