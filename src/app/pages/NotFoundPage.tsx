import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { PageShell } from "./PageShell";

export default function NotFoundPage() {
  return (
    <PageShell
      title="Page Not Found"
      subtitle="The page you're looking for doesn't exist yet. Return to the homepage to continue exploring." 
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "404" }]}
    >
      <div className="rounded-3xl bg-white border border-slate-200 p-10 shadow-sm text-center">
        <p className="text-slate-700 mb-6">This route doesn't exist or may be under construction.</p>
        <Link to="/">
          <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
            Back to Home
          </Button>
        </Link>
      </div>
    </PageShell>
  );
}
