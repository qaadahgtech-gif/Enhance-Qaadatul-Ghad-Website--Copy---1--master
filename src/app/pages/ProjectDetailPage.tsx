import { useParams } from "react-router-dom";
import { PageShell } from "./PageShell";
import { projects } from "./pageData";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <PageShell
        title="Project Not Found"
        subtitle="This project page is unavailable. Explore other student work instead." 
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Projects", to: "/projects" }, { label: "Missing" }]}
      >
        <div className="rounded-3xl bg-white border border-slate-200 p-10 shadow-sm text-center">
          <p className="text-slate-700 mb-6">The requested project was not found.</p>
          <Button className="bg-emerald-600 text-white hover:bg-emerald-700">Return to Projects</Button>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      title={project.title}
      subtitle={project.description}
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Projects", to: "/projects" }, { label: project.title }]}
    >
      <div className="grid gap-8 lg:grid-cols-2 items-start">
        <img
          src={project.image}
          alt={project.title}
          className="w-full rounded-3xl shadow-2xl object-cover h-[420px]"
        />
        <Card className="rounded-3xl border border-slate-200 shadow-sm">
          <CardContent className="p-8">
            <CardHeader>
              <CardTitle className="text-3xl">Project Details</CardTitle>
            </CardHeader>
            <div className="space-y-6">
              <p className="text-slate-700">{project.details}</p>
              <p className="text-slate-600">Tech stack: {project.tech}</p>
              {project.website && (
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors gap-2"
                >
                  Visit Project <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                Apply for support <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
