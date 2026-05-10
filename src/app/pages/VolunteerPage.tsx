import { PageShell } from "./PageShell";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";

export default function VolunteerPage() {
  return (
    <PageShell
      title="Volunteer as a Tutor"
      subtitle="Share your knowledge and mentor Muslim youth in technology and ethics." 
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Volunteer" }]}
    >
      <Card className="rounded-3xl border border-slate-200 shadow-sm">
        <CardContent className="p-8">
          <CardHeader>
            <CardTitle>Volunteer Application</CardTitle>
          </CardHeader>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <Label htmlFor="volunteer-name">Full Name</Label>
                <Input id="volunteer-name" placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="volunteer-email">Email</Label>
                <Input id="volunteer-email" type="email" placeholder="your.email@example.com" />
              </div>
              <div>
                <Label htmlFor="expertise">Expertise</Label>
                <Input id="expertise" placeholder="e.g., Web Development" />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="experience">Years of Experience</Label>
                <Input id="experience" type="number" placeholder="0" />
              </div>
              <div>
                <Label htmlFor="availability">Weekly Availability</Label>
                <Input id="availability" placeholder="Hours per week" />
              </div>
              <div>
                <Label htmlFor="motivation">Why volunteer?</Label>
                <Textarea id="motivation" rows={6} placeholder="Share your motivation..." />
              </div>
            </div>
          </div>
          <div className="mt-8 text-right">
            <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
              Submit Volunteer Form
            </Button>
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
