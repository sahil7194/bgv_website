import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { company } from "@/lib/company";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="logo" href="/" aria-label={`${company.brand} home`} onClick={onClick}>
      <span><ShieldCheck size={18} strokeWidth={2.4} aria-hidden /></span>
      {company.brand}
    </Link>
  );
}
