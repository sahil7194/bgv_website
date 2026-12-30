import { Building2, EyeOff, Link2 } from "lucide-react";

const points = [
  { icon: EyeOff, title: "ID numbers are cut short", text: "Client reports show only the last four characters of an ID number." },
  { icon: Building2, title: "Your company sees its own people", text: "Each client login opens its own lots, and nothing else." },
  { icon: Link2, title: "Candidate links expire", text: "Each link is private to one person. Send a new one and the old one stops working." },
];

export function Privacy() {
  return (
    <section className="privacy">
      <div className="wrap">
        <div className="section-head"><h2>Careful with personal data by design</h2></div>
        <div className="three-up">
          {points.map(({ icon: Icon, title, text }) => (
            <div key={title}><Icon size={26} strokeWidth={1.7} color="var(--color-brand)" aria-hidden /><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
