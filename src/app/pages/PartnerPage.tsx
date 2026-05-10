import { PageShell } from "./PageShell";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";

export default function PartnerPage() {
  return (
    <PageShell
      title="Partner With Us"
      subtitle="Partner with Qaadatul-Ghad to expand our technology education and community outreach." 
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Partner" }]}
    >
      <Card className="rounded-3xl border border-slate-200 shadow-sm">
        <CardContent className="p-8">
          <CardHeader>
            <CardTitle>Partnership Inquiry</CardTitle>
          </CardHeader>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <Label htmlFor="organization">Organization Name</Label>
                <Input id="organization" placeholder="Your organization" />
              </div>
              <div>
                <Label htmlFor="contact-name">Contact Person</Label>
                <Input id="contact-name" placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" placeholder="contact@example.com" />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="partnership-type">Partnership Type</Label>
                <Input id="partnership-type" placeholder="Sponsorship, training, hiring" />
              </div>
              <div>
                <Label htmlFor="partnership-message">Proposal Summary</Label>
                <Textarea id="partnership-message" rows={6} placeholder="Describe how you want to partner..." />
              </div>
            </div>
          </div>
          <div className="mt-8 text-right">
            <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
              Send Partnership Request
            </Button>
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
