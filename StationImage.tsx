import { questions } from "./study";
import "./viva.css";
const exhibits = import.meta.glob("./exhibits/*.jpg", {
  eager: true,
  import: "default",
  query: "?url",
}) as Record<string, string>;
export default function StationImage({ id }: { id: string }) {
  return (
    <img
      className="station-exhibit"
      loading="lazy"
      src={exhibits[`./exhibits/${id}.jpg`]}
      alt={questions.find((q) => q.id === id)?.exhibit ?? "Station exhibit"}
    />
  );
}
