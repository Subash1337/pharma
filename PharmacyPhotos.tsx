import { practiceStations } from "./study";
import StationImage from "./StationImage";
import "./pharmacy-photos.css";

const labels: Record<
  string,
  [title: string, cue: string, ...topics: string[]]
> = {
  "ospe-atenolol": [
    "Atenolol",
    "Hipres-25 · 25 mg tablets. Identify the β₁-selective antagonist.",
    "receptors",
  ],
  "ospe-co-amoxiclav": [
    "Co-amoxiclav",
    "The 1,000 mg total combines amoxicillin 875 mg with clavulanic acid 125 mg.",
    "antimicrobials",
    "routes",
  ],
  "ospe-nasal-spray": [
    "Metered nasal spray",
    "Otrivin Advance · 100 measured sprays. Point out the nasal applicator.",
    "counselling",
  ],
  "ospe-adrenaline": [
    "Adrenaline",
    "Adrenalin · epinephrine 1 mg/mL. Distinguish the concentration from the volume of each vial.",
    "routes",
    "receptors",
  ],
  "ospe-aspirin": [
    "Aspirin",
    "Aspimed · 75 mg enteric-coated tablets. The coating does not remove bleeding risk.",
    "reactions",
  ],
  "ospe-co-trimoxazole": [
    "Co-trimoxazole",
    "Embatrim Forte · sulfamethoxazole 800 mg with trimethoprim 160 mg.",
    "antimicrobials",
  ],
  "ospe-cannula": [
    "IV cannula",
    "Identify the flexible catheter, wings and green injection port.",
  ],
  "ospe-valproate-monitoring": [
    "Valproate",
    "Epiwil SR Chrono 200 · sodium valproate and valproic acid. SR denotes sustained release.",
    "antiepileptics",
    "counselling",
  ],
  "ospe-epilepsy-choice": [
    "Carbamazepine and phenytoin",
    "Compare the release label on Cabrizepine CR 200 with phenytoin sodium 100 mg on Eptocan.",
    "monitoring",
    "metabolism",
  ],
  "ospe-lignocaine-adrenaline": [
    "Lignocaine with adrenaline",
    "Xicaine · 2% refers to lignocaine. The 1 in 80,000 ratio refers to adrenaline.",
    "routes",
  ],
  "ospe-latanoprost": [
    "Latanoprost",
    "Opticular · 0.005% eye drops. Distinguish the concentration from the 2.5 mL bottle volume.",
    "routes",
    "counselling",
  ],
  "ospe-syringe": [
    "Graduated syringe",
    "Identify the barrel markings, plunger and attached needle.",
  ],
};

function Photo({ station }: { station: (typeof practiceStations)[number] }) {
  const [title, cue] = labels[station.id];
  const source = station.refs.find((ref) => ref.source === "ospe1");
  return (
    <figure>
      <StationImage id={station.id} />
      <figcaption>
        <strong>{title}</strong>
        <span>{cue}</span>
        {source && "page" in source && (
          <small>Pharma .OSPE.pdf · p. {source.page}</small>
        )}
      </figcaption>
    </figure>
  );
}

export default function PharmacyPhotos({ topic }: { topic: string }) {
  const photos = practiceStations.filter(
    ({ id, topics }) =>
      labels[id] &&
      (topic === "all" ||
        topics.includes(topic) ||
        labels[id].slice(2).includes(topic)),
  );
  if (!photos.length) return null;
  return (
    <section className="rx-photos" aria-label="Pharmacy photos">
      <h3>Read the label</h3>
      <p>
        Enlarge a pack or device from the OSPE sheets. Packaging varies by
        market.
      </p>
      <div>
        {photos.map((station) => (
          <Photo key={station.id} station={station} />
        ))}
      </div>
    </section>
  );
}
