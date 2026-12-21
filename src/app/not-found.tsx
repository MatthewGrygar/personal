import Link from "next/link";
import { L } from "@/components/L";

// Rendered inside the root layout, so the boot script has already applied the saved language.
export default function NotFound() {
  return (
    <main id="obsah" className="sec">
      <div className="wrap">
        <h1 className="h2">404</h1>
        <p style={{ marginTop: 24, fontSize: 20, lineHeight: 1.5 }}>
          <L cs="Tahle stránka tu není. Možná se přesunula, nebo je v odkazu překlep." en="This page isn’t here. It may have moved, or there’s a typo in the link." />
        </p>
        <p style={{ marginTop: 40 }}>
          <Link className="btn" href="/"><L cs="Zpět na úvod" en="Back to the homepage" /></Link>
        </p>
      </div>
    </main>
  );
}
