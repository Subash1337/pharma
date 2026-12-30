import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Pill, Mic, Images, X } from "lucide-react";
import "./revision-tools.css";

const Drugs = lazy(() => import("./Drugs"));
const Viva = lazy(() => import("./Viva"));

const PharmacyPhotos = lazy(() => import("./PharmacyPhotos"));
const tools = [
  { name: "Drug library", Icon: Pill, content: <Drugs /> },
  { name: "OSPE & Viva", Icon: Mic, content: <Viva /> },
  {
    name: "Pharmacy photos",
    Icon: Images,
    content: <PharmacyPhotos topic="all" />,
  },
];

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
      {tools.map(({ name, Icon }) => (
        <button
          className="utility"
          aria-label={name}
          key={name}
          aria-haspopup="dialog"
          onClick={() => setTool(name)}
        >
          <Icon />
          <span>{name}</span>
        </button>
      ))}
      {createPortal(
        <dialog
          className="resource-dialog"
          aria-label={tool}
          ref={dialog}
          onClose={() => setTool("")}
          onClick={(e) => {
            if (
              e.target === dialog.current ||
              (e.target as Element).closest('a[href^="#"]')
            )
              dialog.current?.close();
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
                {tools.find((item) => item.name === tool)?.content}
              </Suspense>
            </div>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}
