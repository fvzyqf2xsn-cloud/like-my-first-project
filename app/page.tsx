"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  CalendarPlus,
  Camera,
  Check,
  Clock,
  CreditCard,
  Heart,
  Plus,
  Scissors,
  Sparkles,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { HeroDog, SleepingDog, Paw, Bone } from "@/components/dogs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Stat } from "@/components/ui/stat";
import { Modal } from "@/components/ui/modal";

/* ------------------------------------------------------------------ */
/* Mock data                                                           */
/* ------------------------------------------------------------------ */

const appointments = [
  { pet: "Biscuit", breed: "Cockapoo", service: "Full groom", time: "9:00", status: "Confirmed" },
  { pet: "Maple", breed: "Cavalier", service: "Bath & tidy", time: "10:30", status: "Confirmed" },
  { pet: "Juno", breed: "Shih Tzu", service: "Nail clip", time: "11:15", status: "Pending" },
  { pet: "Cooper", breed: "Samoyed", service: "De-shed", time: "13:00", status: "Pending" },
];

const features = [
  {
    icon: <CalendarPlus className="h-5 w-5" />,
    title: "Smart booking",
    body: "An online diary that knows your slots, breeds and groom times — so the day fills itself, no double-bookings.",
  },
  {
    icon: <Heart className="h-5 w-5" />,
    title: "Pet & owner profiles",
    body: "Every coat note, allergy and favourite treat in one place. Pick up exactly where you left off last visit.",
  },
  {
    icon: <Clock className="h-5 w-5" />,
    title: "Reminders that stick",
    body: "Automatic texts trim no-shows to near zero. Gentle nudges before, a warm thank-you after.",
  },
  {
    icon: <CreditCard className="h-5 w-5" />,
    title: "Payments & deposits",
    body: "Take deposits on booking and the balance at pickup. Tips included, reconciled by the day.",
  },
];

const beforeAfters = [
  { breed: "Cockapoo", service: "Full groom" },
  { breed: "Golden Retriever", service: "De-shed & bath" },
  { breed: "Shih Tzu", service: "Face & feet tidy" },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20 ${className ?? ""}`}
    >
      {(eyebrow || title) && (
        <div className="mb-8 flex flex-col gap-2 sm:mb-10">
          {eyebrow && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-accent">
              <Paw className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
          )}
          {title && (
            <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-ink sm:text-[2rem]">
              {title}
            </h2>
          )}
          {description && (
            <p className="max-w-xl text-sm text-ink-muted sm:text-base">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

/**
 * Placeholder before/after card. Intentionally empty art so a groomer can drop
 * their own grooms in later — clearly labelled, never a fake stock photo.
 */
function BeforeAfterCard({
  breed,
  service,
}: {
  breed: string;
  service: string;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-2">
        {[
          { label: "Before", tone: "bg-surface-sunken" },
          {
            label: "After",
            tone: "bg-gradient-to-br from-accent-100 to-blush-soft",
          },
        ].map((panel) => (
          <div
            key={panel.label}
            className={`relative flex aspect-[4/5] flex-col items-center justify-center gap-3 ${panel.tone}`}
          >
            <span className="absolute left-3 top-3 rounded-full bg-surface/80 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-ink-muted backdrop-blur">
              {panel.label}
            </span>
            {panel.label === "After" && (
              <Sparkles className="absolute right-3 top-3 h-4 w-4 text-accent" />
            )}
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface/70 text-accent shadow-sm">
              <Camera className="h-5 w-5" />
            </span>
            <p className="max-w-[10rem] text-center text-xs font-medium text-ink-muted">
              Your real grooms go here
            </p>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-ink">{breed}</span>
          <span className="text-xs text-ink-subtle">{service}</span>
        </div>
        <Badge tone="accent" dot>
          Placeholder
        </Badge>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  function simulateLoad() {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  }

  function confirmBooking() {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setModalOpen(false);
      toast.success("Appointment booked", {
        description: "Biscuit · Full groom · Today 9:00",
      });
    }, 900);
  }

  return (
    <div className="min-h-screen bg-canvas">
      {/* Header ------------------------------------------------------ */}
      <header className="sticky top-0 z-40 border-b border-DEFAULT bg-canvas/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {[
              { label: "Features", href: "#features" },
              { label: "Before & after", href: "#before-after" },
              { label: "Pricing", href: "#pricing" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm text-ink-muted transition-colors duration-fast hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
              Sign in
            </Button>
            <Button size="sm" onClick={() => setModalOpen(true)}>
              <Sparkles className="h-4 w-4" />
              Try the demo
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero ----------------------------------------------------- */}
        <div className="bg-blush-wash">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 sm:px-6 sm:py-20 md:grid-cols-2 md:gap-8">
            <div className="animate-fade-up">
              <Badge tone="accent" className="mb-5">
                <Paw className="h-3.5 w-3.5" />
                Built for dog groomers
              </Badge>
              <h1 className="text-[2.25rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-[3rem]">
                The calm operating system for your grooming salon.
              </h1>
              <p className="mt-5 max-w-md text-base text-ink-muted sm:text-lg">
                Bookings, pet profiles, reminders and payments — in one warm,
                friendly place. Spend less time on admin and more time with the
                dogs.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button onClick={() => setModalOpen(true)}>
                  <CalendarPlus className="h-4 w-4" />
                  Book a demo groom
                </Button>
                <Button
                  variant="secondary"
                  onClick={() =>
                    toast("Added to the waitlist", {
                      description: "We'll be in touch soon.",
                    })
                  }
                >
                  Join the waitlist
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-subtle">
                <Heart className="h-3.5 w-3.5 text-accent" />
                No card needed · Loved by one-chair salons and busy teams alike
              </p>
            </div>

            {/* Hero dog */}
            <div className="relative flex justify-center md:justify-end">
              <div className="absolute -z-0 h-64 w-64 rounded-full bg-blush-soft/60 blur-2xl" />
              <div className="relative w-64 max-w-full animate-float-soft rounded-3xl border border-DEFAULT bg-surface/70 p-4 shadow-lg backdrop-blur sm:w-72">
                <HeroDog className="w-full" />
                <div className="absolute -right-3 -top-3 rotate-3 rounded-full bg-surface px-3 py-1.5 text-xs font-medium text-ink shadow-md">
                  <span className="text-accent">●</span> Biscuit · all done!
                </div>
                <Bone className="absolute -bottom-2 -left-3 h-7 w-7 -rotate-12 text-blush" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip ---------------------------------------------- */}
        <div className="border-y border-DEFAULT bg-surface">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-5 py-8 sm:grid-cols-4 sm:px-6">
            <Stat label="Bookings today" value="18" delta="+12.5%" />
            <Stat label="No-show rate" value="1.2%" delta="-4.0%" />
            <Stat label="Avg. groom" value="£42" delta="+8.2%" />
            <Stat label="Chair time" value="86%" delta="+4.0%" />
          </div>
        </div>

        {/* Features ------------------------------------------------- */}
        <Section
          id="features"
          eyebrow="Everything in one place"
          title="Run the salon, not the spreadsheet"
          description="GroomOS handles the busywork so the day flows — from the first booking to the last wag goodbye."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((f) => (
              <Card key={f.title} className="transition-shadow hover:shadow-md">
                <CardContent className="flex gap-4 pt-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent">
                    {f.icon}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      {f.title}
                    </h3>
                    <p className="text-sm text-ink-muted">{f.body}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* Product preview ------------------------------------------ */}
        <div className="border-t border-DEFAULT bg-surface-sunken paw-grid">
          <Section
            eyebrow="A peek inside"
            title="Your day, at a glance"
            description="Every appointment, pet and payment on one tidy screen. This is live demo data — have a poke around."
          >
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-ink">
                      Today&apos;s schedule
                    </span>
                    <span className="text-xs text-ink-subtle">
                      4 appointments
                    </span>
                  </div>
                  <Button size="sm" variant="secondary" onClick={simulateLoad}>
                    Reload
                  </Button>
                </div>
                <div className="divide-y divide-border border-t border-DEFAULT">
                  {loading
                    ? Array.from({ length: 4 }).map((_, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-4 px-6 py-4"
                        >
                          <Skeleton className="h-9 w-9 rounded-full" />
                          <div className="flex flex-1 flex-col gap-2">
                            <Skeleton className="h-3.5 w-32" />
                            <Skeleton className="h-3 w-20" />
                          </div>
                          <Skeleton className="h-3.5 w-10" />
                        </div>
                      ))
                    : appointments.map((a) => (
                        <div
                          key={a.pet}
                          className="flex items-center gap-4 px-6 py-4 transition-colors duration-fast hover:bg-surface-sunken"
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-50 text-accent">
                            <Paw className="h-4 w-4" />
                          </span>
                          <div className="flex flex-1 flex-col">
                            <span className="text-sm font-medium text-ink">
                              {a.pet}
                              <span className="text-ink-subtle">
                                {" "}
                                · {a.breed}
                              </span>
                            </span>
                            <span className="text-xs text-ink-muted">
                              {a.service}
                            </span>
                          </div>
                          <span className="tabular-nums text-sm text-ink-muted">
                            {a.time}
                          </span>
                          <Badge
                            tone={
                              a.status === "Confirmed" ? "success" : "warning"
                            }
                            dot
                          >
                            {a.status}
                          </Badge>
                        </div>
                      ))}
                </div>
              </Card>

              {/* Designed empty state with a dog */}
              <Card className="flex items-center justify-center">
                <EmptyState
                  illustration={<SleepingDog className="w-full" />}
                  title="No more grooms today"
                  description="Biscuit was the last of the day. Put your feet up — tomorrow's diary is already filling."
                  action={
                    <Button
                      size="sm"
                      onClick={() => toast.success("Let's add a service")}
                    >
                      <Plus className="h-4 w-4" />
                      Add a service
                    </Button>
                  }
                />
              </Card>
            </div>
          </Section>
        </div>

        {/* Before & After ------------------------------------------- */}
        <Section
          id="before-after"
          eyebrow="Before & after"
          title="Show off your best work"
          description="Snap a quick photo at drop-off and pickup. GroomOS keeps the pair side by side on every pet's profile — these cards are placeholders for your own grooms."
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {beforeAfters.map((b) => (
              <BeforeAfterCard
                key={b.breed}
                breed={b.breed}
                service={b.service}
              />
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-ink-subtle">
            <Camera className="h-4 w-4 text-accent" />
            Swap these placeholders for real before &amp; after photos once
            you&apos;re set up.
          </p>
        </Section>

        {/* CTA band ------------------------------------------------- */}
        <Section id="pricing" className="!pt-0">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-500 to-accent-700 px-6 py-12 text-center sm:px-12 sm:py-16">
            <Paw className="absolute -left-6 -top-6 h-28 w-28 text-white/10" />
            <Paw className="absolute -bottom-8 -right-4 h-32 w-32 rotate-12 text-white/10" />
            <Badge className="mb-5 border border-white/20 bg-white/10 text-ink-inverse">
              <Scissors className="h-3.5 w-3.5" />
              Simple, fair pricing
            </Badge>
            <h2 className="mx-auto max-w-xl text-2xl font-semibold tracking-tight text-ink-inverse sm:text-[2rem]">
              Ready to give your salon a calmer day?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-ink-inverse/85 sm:text-base">
              Start free, no card required. One plan, every feature — from your
              first chair to your fifth.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="secondary"
                onClick={() => toast.success("You're on the list!")}
              >
                Get started free
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                className="text-ink-inverse hover:bg-white/10 hover:text-ink-inverse"
                onClick={() => setModalOpen(true)}
              >
                Watch the demo
              </Button>
            </div>
          </div>
        </Section>
      </main>

      {/* Footer ----------------------------------------------------- */}
      <footer className="border-t border-DEFAULT bg-surface">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:px-6 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-3">
              <Logo />
              <p className="max-w-xs text-sm text-ink-muted">
                The calm operating system for dog grooming. Made with{" "}
                <Heart className="inline h-3.5 w-3.5 align-text-bottom text-accent" />{" "}
                for groomers.
              </p>
            </div>
            <nav className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
              {["Features", "Before & after", "Pricing", "Sign in"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-ink-muted transition-colors duration-fast hover:text-ink"
                  >
                    {item}
                  </a>
                ),
              )}
            </nav>
          </div>
          <div className="flex items-center justify-between border-t border-DEFAULT pt-6">
            <p className="text-xs text-ink-subtle">
              GroomOS · {new Date().getFullYear()}
            </p>
            <Bone className="h-5 w-5 text-blush" />
          </div>
        </div>
      </footer>

      {/* Booking modal (live demo) ---------------------------------- */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Book a groom"
        description="Confirm the details below to add this to today's schedule."
        footer={
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button size="sm" loading={saving} onClick={confirmBooking}>
              {!saving && <Check className="h-4 w-4" />}
              Confirm
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4 pb-2">
          <Input label="Pet" defaultValue="Biscuit" />
          <Input label="Service" defaultValue="Full groom" />
          <Input label="Time" defaultValue="09:00" />
        </div>
      </Modal>
    </div>
  );
}
