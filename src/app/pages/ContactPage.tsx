import { PageShell } from "./PageShell";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Mail, Phone, Globe } from "lucide-react";

export default function ContactPage() {
  return (
    <PageShell
      title="Contact Us"
      subtitle="Get in touch with Qaadatul-Ghad for questions, partnerships, and program support." 
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <Card className="rounded-3xl border border-slate-200 shadow-sm">
          <CardContent className="p-8 space-y-6">
            <div className="flex items-center gap-4">
              <div className="rounded-3xl bg-emerald-50 p-4 text-emerald-600">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Email</p>
                <p className="text-slate-600">info@qaadatulghad.org</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="rounded-3xl bg-emerald-50 p-4 text-emerald-600">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Phone</p>
                <p className="text-slate-600">+234 (0) 123 456 7890</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="rounded-3xl bg-emerald-50 p-4 text-emerald-600">
                <Globe className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Website</p>
                <p className="text-slate-600">www.qaadatulghad.org</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border border-slate-200 shadow-sm">
          <CardContent className="p-8 space-y-6">
            <div className="grid gap-4">
              <div>
                <Label htmlFor="contact-name">Name</Label>
                <Input id="contact-name" placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" placeholder="your.email@example.com" />
              </div>
              <div>
                <Label htmlFor="contact-message">Message</Label>
                <Textarea id="contact-message" rows={5} placeholder="How can we help you?" />
              </div>
            </div>
            <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
              Send Message
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
