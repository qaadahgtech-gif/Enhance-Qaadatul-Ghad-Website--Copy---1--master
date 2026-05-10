import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { ArrowRight, BookOpen, Heart, Lightbulb, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { PageShell } from "./PageShell";

export default function AboutPage() {
  return (
    <PageShell
      title="About Qaadatul-Ghad"
      subtitle="Learn how our foundation trains Muslim youth to become technology leaders with strong Islamic values."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
    >
      <div className="grid gap-8 lg:grid-cols-2 items-center">
        <div className="space-y-6">
          <p className="text-slate-700 leading-relaxed">
            Qaadatul-Ghad is dedicated to empowering Muslim youth through technology education,
            mentorship, and community leadership. We create an inclusive environment where ethics,
            innovation, and Islamic values are taught together.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="border border-emerald-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Mission</CardTitle>
                <CardDescription>Build capable, ethical Muslim leaders in tech.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">
                  We support students through scholarships, guided learning, and faith-centered mentorship.
                </p>
              </CardContent>
            </Card>
            <Card className="border border-emerald-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Vision</CardTitle>
                <CardDescription>Transform communities using technology and faith.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">
                  Our goal is a future where Muslim youth lead ethical digital innovation worldwide.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-emerald-50 p-6 text-center">
              <Heart className="mx-auto mb-4 h-8 w-8 text-emerald-600" />
              <p className="font-semibold text-slate-900">Values</p>
            </div>
            <div className="rounded-3xl bg-emerald-50 p-6 text-center">
              <Users className="mx-auto mb-4 h-8 w-8 text-emerald-600" />
              <p className="font-semibold text-slate-900">Community</p>
            </div>
            <div className="rounded-3xl bg-emerald-50 p-6 text-center">
              <Lightbulb className="mx-auto mb-4 h-8 w-8 text-emerald-600" />
              <p className="font-semibold text-slate-900">Innovation</p>
            </div>
          </div>
          <Link to="/programs">
            <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
              View Programs <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-4">
          <img
            src="https://images.unsplash.com/photo-1531497082986-2422f7b87330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Students collaborating"
            className="rounded-3xl shadow-2xl w-full object-cover h-96"
          />
          <img
            src="https://images.unsplash.com/photo-1653669487404-09c3617c2b6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Technology training"
            className="rounded-3xl shadow-2xl w-full object-cover h-80"
          />
        </div>
      </div>
    </PageShell>
  );
}
