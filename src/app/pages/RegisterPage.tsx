import { PageShell } from "./PageShell";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";

export default function RegisterPage() {
  return (
    <PageShell
      title="Register for a Program"
      subtitle="Submit your application to join our next cohort of Muslim tech leaders." 
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Register" }]}
    >
      <Card className="rounded-3xl border border-slate-200 shadow-sm">
        <CardContent className="p-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Your full name" />
              </div>
              <div>
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" placeholder="your.email@example.com" />
              </div>
              <div>
                <Label htmlFor="program">Program Interest</Label>
                <Input id="program" placeholder="Software Development, Innovation Labs..." />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="country">Country</Label>
                <Input id="country" placeholder="Your country" />
              </div>
              <div>
                <Label htmlFor="background">Background summary</Label>
                <Textarea id="background" rows={6} placeholder="Share your education or experience..." />
              </div>
            </div>
          </div>
          <div className="mt-8 text-right">
            <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
              Submit Application
            </Button>
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
