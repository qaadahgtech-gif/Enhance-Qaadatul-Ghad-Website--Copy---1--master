import { PageShell } from "./PageShell";
import { Button } from "../components/ui/button";
import { ArrowRight, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function DonatePage() {
  return (
    <PageShell
      title="Donate Now"
      subtitle="Support Qaadatul-Ghad and help Muslim youth access technology education and mentorship." 
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Donate" }]}
    >
      <div className="grid gap-8 lg:grid-cols-2 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 rounded-full bg-emerald-100 px-4 py-2 text-emerald-700">
            <Heart className="h-6 w-6" />
            <span>Secure online giving with trusted support.</span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            Your contribution makes it possible for students to receive training, scholarships, and mentorship.
            Every donation helps us scale programs, launch new labs, and support families across the community.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 border border-emerald-200 shadow-sm">
              <p className="text-3xl font-bold text-emerald-600">$50</p>
              <p className="text-slate-600 mt-2">Books and exam fees</p>
            </div>
            <div className="rounded-3xl bg-white p-6 border border-emerald-200 shadow-sm">
              <p className="text-3xl font-bold text-emerald-600">$250</p>
              <p className="text-slate-600 mt-2">Course access and mentorship</p>
            </div>
          </div>
          <Link to="/register">
            <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
              Start Donation <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        <div className="rounded-3xl bg-emerald-50 p-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Why Donate?</h2>
          <ul className="space-y-4 text-slate-700">
            <li>Enable technology scholarships for deserving students.</li>
            <li>Support ethical digital literacy and Islamic leadership.</li>
            <li>Grow community-driven tech solutions across Africa.</li>
          </ul>
        </div>
      </div>
    </PageShell>
  );
}
