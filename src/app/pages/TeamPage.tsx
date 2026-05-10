import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { PageShell } from "./PageShell";
import { team } from "./pageData";

export default function TeamPage() {
  return (
    <PageShell
      title="Our Team"
      subtitle="Meet the mentors, leaders, and community members driving our foundation." 
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Team" }]}
    >
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {team.map((member) => (
          <Link key={member.id} to="/team" className="group">
            <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <CardHeader>
                  <CardTitle>{member.name}</CardTitle>
                </CardHeader>
                <p className="text-emerald-600 mb-3">{member.role}</p>
                <p className="text-sm text-slate-600">{member.bio}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
