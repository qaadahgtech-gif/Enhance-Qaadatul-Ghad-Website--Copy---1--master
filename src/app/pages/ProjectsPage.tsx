import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { PageShell } from "./PageShell";
import { projects } from "./pageData";

export default function ProjectsPage() {
  return (
    <PageShell
      title="Student Projects"
      subtitle="Discover the innovative work built by Qaadatul-Ghad students."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Projects" }]}
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <Link key={project.id} to={`/projects/${project.id}`} className="block">
            <Card className="group overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-600">{project.tech}</p>
                  <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
                    Read More <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
