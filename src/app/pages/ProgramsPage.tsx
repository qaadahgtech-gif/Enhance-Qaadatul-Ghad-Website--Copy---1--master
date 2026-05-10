import { Link } from "react-router-dom";
import { ArrowRight, Code, Heart, Lightbulb, Users } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { PageShell } from "./PageShell";
import { programs } from "./pageData";

const iconMap: Record<string, React.ReactNode> = {
  "software-development": <Code className="w-10 h-10 text-emerald-600" />,
  "innovation-labs": <Lightbulb className="w-10 h-10 text-emerald-600" />,
  mentorship: <Users className="w-10 h-10 text-emerald-600" />,
  "tech-scholarships": <Heart className="w-10 h-10 text-emerald-600" />,
};

export default function ProgramsPage() {
  return (
    <PageShell
      title="Programs"
      subtitle="Explore our full set of training, mentorship, and scholarship opportunities."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Programs" }]}
    >
      <div className="grid gap-8 lg:grid-cols-2">
        {programs.map((program) => (
          <Card key={program.id} className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <div className="mb-4">{iconMap[program.id]}</div>
              <CardTitle>{program.title}</CardTitle>
              <CardDescription>{program.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-6">{program.details}</p>
              <Link to="/register">
                <Button className="bg-emerald-600 text-white hover:bg-emerald-700 w-full">
                  {program.cta}
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="rounded-3xl bg-emerald-50 p-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Join a Program Today</h2>
            <p className="text-slate-600 mt-2 max-w-2xl">
              Select your path and begin a journey that brings together faith and future-ready technology skills.
            </p>
          </div>
          <Link to="/register">
            <Button className="bg-white text-emerald-700 border border-emerald-600 hover:bg-emerald-50">
              Register Now <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
