import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { IsoStack } from "@/components/iso-tile";

export const metadata: Metadata = { title: "Page Not Found | BGV" };

export default function NotFound() {
  return (
    <div className="wrap not-found">
      <div>
        <h1>We couldn’t verify this page</h1>
        <p className="mt-[22px] mb-[30px] text-[19px] text-body">It has moved, or the address is wrong. If you were sent a verification link, open it again from the original message.</p>
        <div className="btn-row">
          <Link className="btn-primary" href="/">Go to the home page</Link>
          <Link className="btn-outline" href="/candidates">Help for candidates</Link>
        </div>
      </div>
      <div className="overflow-hidden rounded-[28px]"><IsoStack icon={Search} color="#0065ff" background="#dbe9ff" /></div>
    </div>
  );
}
