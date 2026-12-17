import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleCheck,
  Clock3,
  Construction,
  HardHat,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  UsersRound,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  advantages,
  certifications,
  contactDetails,
  faqs,
  homeServices,
  jobOpenings,
  leadershipRoles,
  milestones,
  photos,
  processSteps,
  projectCategories,
  projects,
  serviceAreas,
  serviceDetails,
  testimonials,
  type ProjectCategory,
} from "@/lib/terraforma-content";
import { PageBanner, Reveal, SectionHeading } from "@/components/terraforma/site-shell";

function ButtonArrow() {
  return <ArrowUpRight size={16} aria-hidden="true" />;
}

function FieldError({ message }: { message?: string | undefined }) {
  return message ? <p className="field-error mt-1.5" role="alert">{message}</p> : null;
}

function TextField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold text-deep-blue">{label}</Label>
      {children}
      <FieldError message={error} />
    </div>
  );
}

function AnimatedStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = document.getElementById(`stat-${label.replaceAll(" ", "-")}`);
    if (!element || started) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setStarted(true);
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setDisplayValue(value);
          observer.disconnect();
          return;
        }
        const start = performance.now();
        const duration = 1200;
        let frame = 0;
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setDisplayValue(Math.floor(progress * value));
          if (progress < 1) frame = requestAnimationFrame(tick);
          else observer.disconnect();
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [label, started, value]);

  return (
    <div id={`stat-${label.replaceAll(" ", "-")}`} className="text-center">
      <p className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
        {displayValue}{suffix}
      </p>
      <p className="mt-2 text-xs font-medium leading-5 text-primary-foreground/75 sm:text-sm">{label}</p>
    </div>
  );
}

function ServiceCard({ service, index }: { service: (typeof serviceAreas)[number]; index: number }) {
  const Icon = service.icon;
  const points = serviceDetails[service.title] ?? [];

  return (
    <details className="group lift-card rounded-md border border-border bg-card p-5 shadow-sm open:border-bright-blue/45 open:bg-light-blue/45">
      <summary className="flex cursor-pointer list-none items-start gap-4 [&::-webkit-details-marker]:hidden">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-light-blue text-bright-blue">
          <Icon size={21} strokeWidth={1.8} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="mb-1 block text-[0.68rem] font-bold uppercase tracking-[0.12em] text-bright-blue">{String(index + 1).padStart(2, "0")}</span>
          <span className="block font-display text-base font-semibold leading-6 text-deep-blue">{service.title}</span>
        </span>
        <ChevronDown size={18} className="mt-1 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="ml-[3.75rem] mt-4 border-t border-blue-line/70 pt-4">
        <p className="text-sm leading-6 text-muted-foreground">{service.description}</p>
        <ul className="mt-3 grid gap-2">
          {points.map((point) => (
            <li className="flex gap-2 text-sm leading-6 text-foreground/85" key={point}>
              <Check className="mt-1 shrink-0 text-bright-blue" size={15} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="photo-card group h-auto w-full flex-col overflow-hidden rounded-md border border-border bg-card p-0 text-left shadow-sm hover:bg-card">
          <span className="relative block aspect-[4/3] w-full overflow-hidden bg-light-blue">
            <img src={project.image} alt={project.alt} width={1536} height={1024} loading="lazy" className="photo-zoom h-full w-full object-cover" />
            <span className="absolute left-3 top-3 rounded-sm bg-background/95 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.09em] text-deep-blue">
              {project.category}
            </span>
          </span>
          <span className="block w-full p-5">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <MapPin size={13} className="text-bright-blue" /> {project.location}
            </span>
            <span className="mt-2 flex items-start justify-between gap-3">
              <span className="font-display text-lg font-semibold leading-6 text-deep-blue">{project.title}</span>
              <ArrowUpRight className="mt-1 shrink-0 text-bright-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={18} />
            </span>
            <span className="mt-2 block text-sm leading-6 text-muted-foreground">{project.summary}</span>
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto p-0 sm:max-w-2xl">
        <img src={project.image} alt={project.alt} width={1536} height={1024} className="aspect-[16/8] w-full object-cover" />
        <div className="p-6 sm:p-8">
          <DialogHeader>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-bright-blue">{project.category} · {project.location}</p>
            <DialogTitle className="mt-2 font-display text-2xl text-deep-blue">{project.title}</DialogTitle>
            <DialogDescription className="mt-2 text-sm leading-7 text-muted-foreground">{project.summary}</DialogDescription>
          </DialogHeader>
          <p className="mt-5 border-t border-border pt-4 text-xs leading-6 text-muted-foreground">
            Illustrative project profile. Replace with an approved project description and verified details.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const contactSchema = z.object({
    name: z.string().trim().min(2, "Enter your name.").max(100, "Name must be 100 characters or fewer."),
    email: z.string().trim().email("Enter a valid email address.").max(254, "Email must be 254 characters or fewer."),
    phone: z.string().trim().min(7, "Enter a valid phone number.").max(25, "Phone number must be 25 characters or fewer.").regex(/^[+0-9()\s-]+$/, "Use numbers and standard phone punctuation only."),
    company: z.string().trim().max(120, "Company must be 120 characters or fewer."),
    service: z.string().min(1, "Select a service."),
    message: z.string().trim().min(10, "Please provide at least 10 characters.").max(1200, "Message must be 1,200 characters or fewer."),
  });
  type ContactValues = z.infer<typeof contactSchema>;
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", company: "", service: "", message: "" },
  });

  const submit = form.handleSubmit(() => setSubmitted(true));

  if (submitted) {
    return (
      <div className="rounded-md border border-blue-line bg-light-blue p-7 sm:p-9" role="status" aria-live="polite">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-background text-bright-blue"><CircleCheck size={26} /></span>
        <h3 className="mt-5 font-display text-2xl font-bold text-deep-blue">Thank you for reaching out.</h3>
        <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
          This preview does not send or store submissions yet. Contact the team directly at{" "}
          <a className="font-semibold text-bright-blue underline underline-offset-4" href={`mailto:${contactDetails.contactEmail}`}>{contactDetails.contactEmail}</a>{" "}
          or call {contactDetails.phone}.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => { setSubmitted(false); form.reset(); }}>Send another message</Button>
      </div>
    );
  }

  return (
    <form className="grid gap-5" onSubmit={submit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="contact-name" label="Full name" error={form.formState.errors.name?.message}>
          <Input id="contact-name" autoComplete="name" maxLength={100} placeholder="Your name" aria-invalid={Boolean(form.formState.errors.name)} {...form.register("name")} />
        </TextField>
        <TextField id="contact-email" label="Email" error={form.formState.errors.email?.message}>
          <Input id="contact-email" type="email" autoComplete="email" maxLength={254} placeholder="you@company.com" aria-invalid={Boolean(form.formState.errors.email)} {...form.register("email")} />
        </TextField>
        <TextField id="contact-phone" label="Phone" error={form.formState.errors.phone?.message}>
          <Input id="contact-phone" type="tel" autoComplete="tel" maxLength={25} placeholder="051-6128756" aria-invalid={Boolean(form.formState.errors.phone)} {...form.register("phone")} />
        </TextField>
        <TextField id="contact-company" label="Company (optional)" error={form.formState.errors.company?.message}>
          <Input id="contact-company" autoComplete="organization" maxLength={120} placeholder="Company name" aria-invalid={Boolean(form.formState.errors.company)} {...form.register("company")} />
        </TextField>
      </div>
      <TextField id="contact-service" label="Service interested in" error={form.formState.errors.service?.message}>
        <Controller name="service" control={form.control} render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger id="contact-service" aria-label="Service interested in" aria-invalid={Boolean(form.formState.errors.service)}>
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent>
              {serviceAreas.map((service) => <SelectItem key={service.title} value={service.title}>{service.title}</SelectItem>)}
            </SelectContent>
          </Select>
        )} />
      </TextField>
      <TextField id="contact-message" label="Project details" error={form.formState.errors.message?.message}>
        <Textarea id="contact-message" rows={5} maxLength={1200} placeholder="Tell us about the location, scope, and schedule." aria-invalid={Boolean(form.formState.errors.message)} {...form.register("message")} />
      </TextField>
      <Button type="submit" size="lg" className="w-full gap-2 sm:w-fit">
        Send project enquiry <ButtonArrow />
      </Button>
    </form>
  );
}

function CareersForm() {
  const [submitted, setSubmitted] = useState(false);
  const [resume, setResume] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState("");
  const careerSchema = z.object({
    name: z.string().trim().min(2, "Enter your name.").max(100, "Name must be 100 characters or fewer."),
    email: z.string().trim().email("Enter a valid email address.").max(254, "Email must be 254 characters or fewer."),
    phone: z.string().trim().min(7, "Enter a valid phone number.").max(25, "Phone number must be 25 characters or fewer.").regex(/^[+0-9()\s-]+$/, "Use numbers and standard phone punctuation only."),
    position: z.string().min(1, "Select a position."),
    experience: z.string().trim().min(1, "Tell us about your experience.").max(240, "Experience must be 240 characters or fewer."),
    message: z.string().trim().max(1200, "Message must be 1,200 characters or fewer."),
  });
  type CareerValues = z.infer<typeof careerSchema>;
  const form = useForm<CareerValues>({
    resolver: zodResolver(careerSchema),
    defaultValues: { name: "", email: "", phone: "", position: "", experience: "", message: "" },
  });

  const submit = form.handleSubmit(() => {
    if (resume && !["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(resume.type)) {
      setResumeError("Upload a PDF, DOC, or DOCX file.");
      return;
    }
    if (resume && resume.size > 5 * 1024 * 1024) {
      setResumeError("Your CV must be 5 MB or smaller.");
      return;
    }
    setResumeError("");
    setSubmitted(true);
  });

  if (submitted) {
    return (
      <div className="rounded-md border border-blue-line bg-light-blue p-7 sm:p-9" role="status" aria-live="polite">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-background text-bright-blue"><CircleCheck size={26} /></span>
        <h3 className="mt-5 font-display text-2xl font-bold text-deep-blue">Your application is ready.</h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          This preview does not submit applications yet. Email your CV and application details to{" "}
          <a className="font-semibold text-bright-blue underline underline-offset-4" href={`mailto:${contactDetails.hrEmail}`}>{contactDetails.hrEmail}</a>.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => { setSubmitted(false); setResume(null); form.reset(); }}>Start another application</Button>
      </div>
    );
  }

  return (
    <form className="grid gap-5" onSubmit={submit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="career-name" label="Full name" error={form.formState.errors.name?.message}>
          <Input id="career-name" autoComplete="name" maxLength={100} placeholder="Your name" aria-invalid={Boolean(form.formState.errors.name)} {...form.register("name")} />
        </TextField>
        <TextField id="career-email" label="Email" error={form.formState.errors.email?.message}>
          <Input id="career-email" type="email" autoComplete="email" maxLength={254} placeholder="you@email.com" aria-invalid={Boolean(form.formState.errors.email)} {...form.register("email")} />
        </TextField>
        <TextField id="career-phone" label="Phone" error={form.formState.errors.phone?.message}>
          <Input id="career-phone" type="tel" autoComplete="tel" maxLength={25} placeholder="051-6128756" aria-invalid={Boolean(form.formState.errors.phone)} {...form.register("phone")} />
        </TextField>
        <TextField id="career-position" label="Position applied for" error={form.formState.errors.position?.message}>
          <Controller name="position" control={form.control} render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="career-position" aria-label="Position applied for" aria-invalid={Boolean(form.formState.errors.position)}>
                <SelectValue placeholder="Choose a position" />
              </SelectTrigger>
              <SelectContent>
                {jobOpenings.map((job) => <SelectItem key={job.title} value={job.title}>{job.title}</SelectItem>)}
              </SelectContent>
            </Select>
          )} />
        </TextField>
      </div>
      <TextField id="career-experience" label="Experience" error={form.formState.errors.experience?.message}>
        <Input id="career-experience" maxLength={240} placeholder="Years and relevant experience" aria-invalid={Boolean(form.formState.errors.experience)} {...form.register("experience")} />
      </TextField>
      <TextField id="career-resume" label="CV upload (PDF, DOC, or DOCX; up to 5 MB)" error={resumeError}>
        <Input
          id="career-resume"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          aria-invalid={Boolean(resumeError)}
          className="h-auto min-h-11 file:mr-3 file:cursor-pointer"
          onChange={(event) => { setResume(event.target.files?.[0] ?? null); setResumeError(""); }}
        />
      </TextField>
      <TextField id="career-message" label="Message (optional)" error={form.formState.errors.message?.message}>
        <Textarea id="career-message" rows={4} maxLength={1200} placeholder="Add a short note for the hiring team." aria-invalid={Boolean(form.formState.errors.message)} {...form.register("message")} />
      </TextField>
      <Button type="submit" size="lg" className="w-full gap-2 sm:w-fit">Prepare application <ButtonArrow /></Button>
    </form>
  );
}

function PageCta({
  title,
  description,
  buttonLabel = "Request a Quote",
  href,
}: {
  title: string;
  description: string;
  buttonLabel?: string;
  href?: string;
}) {
  return (
    <section className="blue-panel py-14 text-primary-foreground sm:py-16">
      <div className="site-container grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold leading-tight sm:text-3xl">{title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-primary-foreground/80">{description}</p>
        </div>
        <Button asChild size="lg" variant="secondary" className="group w-fit gap-2">
          {href ? (
            <a href={href}>{buttonLabel}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></a>
          ) : (
            <Link to="/contact">{buttonLabel}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link>
          )}
        </Button>
      </div>
    </section>
  );
}

function HomePage() {
  const slides = useMemo(() => [
    { src: photos.refinery, alt: "Oil and gas refinery towers and pipe racks illuminated against the evening sky" },
    { src: photos.pipeline, alt: "Pipeline construction underway across a mountain valley in Pakistan" },
    { src: photos.welding, alt: "Skilled welder fabricating industrial piping in a modern workshop" },
  ], []);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 7000);
    return () => window.clearInterval(interval);
  }, [slides.length]);

  const activeQuote = testimonials[activeTestimonial];

  return (
    <>
      <section className="relative isolate flex min-h-[36rem] items-center overflow-hidden bg-deep-blue sm:min-h-[42rem] lg:min-h-[calc(100svh-7rem)]">
        {slides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={index === activeSlide ? slide.alt : ""}
            aria-hidden={index !== activeSlide}
            width={1536}
            height={1024}
            fetchPriority={index === 0 ? "high" : "auto"}
            loading={index === 0 ? "eager" : "lazy"}
            className={`hero-slide absolute inset-0 -z-20 h-full w-full object-cover ${index === activeSlide ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 -z-10 bg-deep-blue/75" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-deep-blue/90 via-deep-blue/62 to-deep-blue/15" />
        <div className="site-container grid w-full grid-cols-1 items-end gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_13rem] lg:items-center">
          <div className="max-w-3xl">
            <Reveal>
              <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.17em] text-primary-foreground/80">
                <span className="h-px w-8 bg-primary-foreground/70" /> Terraforma Engineering · Pakistan
              </p>
              <h1 className="font-display text-4xl font-bold leading-[1.13] text-primary-foreground sm:text-5xl lg:text-6xl">
                Engineering the Backbone of Pakistan’s Oil &amp; Gas Industry
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-primary-foreground/82 sm:text-lg sm:leading-8">
                Building Pakistan’s energy infrastructure for 35+ years through dependable industrial construction, skilled people, and safety-led execution.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="secondary" className="group gap-2">
                  <Link to="/services">Our Services <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/60 bg-primary-foreground/10 text-primary-foreground shadow-none hover:bg-primary-foreground/15 hover:text-primary-foreground">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </Reveal>
          </div>
          <div className="hidden items-end justify-end gap-2 lg:flex" aria-label="Hero image selection">
            {slides.map((slide, index) => (
              <Button
                key={slide.src}
                variant="ghost"
                size="icon"
                aria-label={`Show image ${index + 1}: ${slide.alt}`}
                aria-pressed={index === activeSlide}
                className={`h-9 w-9 rounded-full border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/15 ${index === activeSlide ? "bg-primary-foreground/20" : "bg-transparent"}`}
                onClick={() => setActiveSlide(index)}
              >
                <span className={`h-2 w-2 rounded-full ${index === activeSlide ? "bg-primary-foreground" : "bg-primary-foreground/55"}`} />
              </Button>
            ))}
          </div>
        </div>
        <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-primary-foreground/75 sm:block">
          <a href="#experience" aria-label="Scroll to company highlights"><ArrowDownRight size={22} /></a>
        </div>
      </section>

      <section id="experience" className="bg-deep-blue py-8 sm:py-10">
        <div className="site-container grid grid-cols-2 gap-y-7 sm:grid-cols-4 sm:divide-x sm:divide-primary-foreground/20">
          <AnimatedStat value={35} suffix="+" label="Years of experience" />
          <AnimatedStat value={200} suffix="+" label="Projects completed" />
          <AnimatedStat value={1000} suffix="+" label="Skilled workforce" />
          <AnimatedStat value={100} suffix="%" label="Safety commitment" />
        </div>
      </section>

      <section className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="photo-card relative overflow-hidden rounded-md bg-light-blue">
              <img src={photos.team} alt="Terraforma-style project engineers reviewing work beside an industrial storage tank" width={1536} height={1024} loading="lazy" className="photo-zoom aspect-[5/4] w-full object-cover" />
              <div className="absolute bottom-4 left-4 max-w-[14rem] rounded-sm bg-background/95 p-4 shadow-md sm:bottom-6 sm:left-6">
                <p className="font-display text-2xl font-bold text-deep-blue">35+</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">Years of industrial construction experience</p>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.13em] text-bright-blue">About Terraforma</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-deep-blue sm:text-4xl">Experience that moves essential projects forward.</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
              Terraforma Engineering is an industrial construction and contracting company in Pakistan, specializing in oil and gas projects. For more than 35 years, our work has been shaped by practical site knowledge and a dedicated labor force.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              From plant construction to pipeline installation and technical manpower, we bring people, planning, and field execution together around each project’s needs.
            </p>
            <Button asChild variant="outline" className="group mt-7 gap-2 border-bright-blue/40 text-deep-blue hover:border-bright-blue hover:bg-light-blue">
              <Link to="/about">Learn more <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="section-space section-grid">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="What we do" title="Industrial capability, built around your project" description="Integrated construction and contracting services for the oil and gas sector." centered /></Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} className="h-full">
                  <article className="lift-card h-full rounded-md border border-border/80 bg-background p-6 shadow-sm">
                    <span className="grid h-12 w-12 place-items-center rounded-md bg-light-blue text-bright-blue"><Icon size={22} strokeWidth={1.8} /></span>
                    <h3 className="mt-5 font-display text-lg font-semibold leading-6 text-deep-blue">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.description}</p>
                    <Link to="/services" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-bright-blue">
                      Explore services <ArrowRight size={15} />
                    </Link>
                    <span className="sr-only">Service {index + 1}</span>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline" className="gap-2 border-bright-blue/40 text-deep-blue">
              <Link to="/services">View all services <ButtonArrow /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Why Terraforma" title="A steady partner from site preparation to handover" description="We bring field experience, workforce coordination, and a consistent focus on safe, quality delivery." /></Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((feature) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.title}>
                  <div className="flex h-full gap-4 border-t-2 border-blue-line bg-background px-1 py-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-light-blue text-bright-blue"><Icon size={20} /></span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold text-deep-blue">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-light-blue/65">
        <div className="site-container">
          <Reveal><div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="Representative work" title="Built for demanding environments" description="Project profiles shown here are editable placeholders until approved project details are added." /><Button asChild variant="outline" className="mb-10 w-fit gap-2 border-bright-blue/40 text-deep-blue"><Link to="/projects">View projects <ButtonArrow /></Link></Button></div></Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <Reveal key={project.title} className="h-full">
                <Link to="/projects" className="photo-card group block h-full overflow-hidden rounded-md border border-border bg-background shadow-sm">
                  <div className="aspect-[4/3] overflow-hidden"><img src={project.image} alt={project.alt} width={1536} height={1024} loading="lazy" className="photo-zoom h-full w-full object-cover" /></div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-bright-blue">{project.category} · {project.location}</p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-deep-blue">{project.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.summary}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-border py-9">
        <div className="site-container">
          <Reveal><div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.13em] text-bright-blue">Trusted delivery</p><h2 className="mt-2 font-display text-xl font-bold text-deep-blue">Client &amp; partner network</h2></div><p className="text-xs text-muted-foreground">Illustrative logo placeholders · replace with approved partner marks</p></div></Reveal>
        </div>
        <div className="partner-marquee overflow-hidden" aria-label="Partner logo placeholders">
          <div className="partner-track flex w-max items-center gap-4">
            {[...Array(2)].flatMap((_, loop) => ["ENERGY PARTNER", "INDUSTRIAL CLIENT", "PROJECT DELIVERY", "FIELD SERVICES", "ENGINEERING TEAM"].map((label, index) => (
              <div key={`${loop}-${index}`} aria-hidden={loop === 1} className="flex h-16 w-52 items-center justify-center gap-3 border border-border bg-light-blue/50 px-5 text-center">
                <span className="h-7 w-1 bg-bright-blue" />
                <span className="font-display text-xs font-bold tracking-[0.08em] text-deep-blue">{label}</span>
              </div>
            )))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.13em] text-bright-blue">What partners value</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-deep-blue sm:text-4xl">Work that earns confidence on site.</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">Illustrative feedback placeholders — replace with approved client testimonials before publication.</p>
            <div className="mt-7 flex items-center gap-2">
              <Button variant="outline" size="icon" aria-label="Previous testimonial" onClick={() => setActiveTestimonial((index) => (index + testimonials.length - 1) % testimonials.length)}><ArrowLeft size={17} /></Button>
              <Button variant="outline" size="icon" aria-label="Next testimonial" onClick={() => setActiveTestimonial((index) => (index + 1) % testimonials.length)}><ArrowRight size={17} /></Button>
              <span className="ml-2 text-xs font-medium text-muted-foreground">{activeTestimonial + 1} / {testimonials.length}</span>
            </div>
          </Reveal>
          <Reveal>
            {activeQuote ? <blockquote className="border-l-4 border-bright-blue bg-light-blue p-6 sm:p-9">
              <p className="font-display text-xl font-semibold leading-8 text-deep-blue sm:text-2xl">“{activeQuote.quote}”</p>
              <footer className="mt-7">
                <p className="text-sm font-semibold text-deep-blue">{activeQuote.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{activeQuote.role}</p>
              </footer>
            </blockquote> : null}
          </Reveal>
        </div>
      </section>

      <PageCta title="Have a project in mind? Let’s build it together." description="Talk with Terraforma about your project scope, site requirements, and delivery goals." buttonLabel="Start a conversation" />
    </>
  );
}

export function HomePageRoute() {
  return <HomePage />;
}

export function AboutPage() {
  return (
    <>
      <PageBanner eyebrow="About Terraforma" title="Built on experience. Focused on what’s next." description="More than 35 years of industrial construction and contracting experience in Pakistan’s oil and gas sector." image={photos.team} imageAlt="Project engineers reviewing an oil and gas construction site beside a storage tank" />
      <section className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <Reveal><img src={photos.refinery} alt="Large-scale oil and gas processing facility with illuminated steel equipment" width={1536} height={1024} loading="lazy" className="aspect-[5/4] w-full rounded-md object-cover" /></Reveal>
          <Reveal>
            <SectionHeading eyebrow="Our story" title="A leading industrial contractor, shaped by the field" />
            <p className="-mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
              Terraforma Engineering has more than 35 years of experience in industrial oil and gas construction and contracting in Pakistan. Our work spans critical facilities, pipeline systems, mechanical installation, steel structures, and technical workforce support.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              Our dedicated labor force and experienced project teams help clients coordinate complex work across demanding sites. We bring a practical, safety-led mindset to each assignment—from early planning through quality checks and handover.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-5">
              <div><p className="font-display text-2xl font-bold text-deep-blue">35+</p><p className="mt-1 text-xs text-muted-foreground">Years in the sector</p></div>
              <div><p className="font-display text-2xl font-bold text-deep-blue">Pakistan</p><p className="mt-1 text-xs text-muted-foreground">Our home market</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space section-grid">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="What guides us" title="Purpose, direction, and values" description="A clear point of view for the way we work, lead, and support our clients." centered /></Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "Our mission", text: "Deliver dependable industrial construction through skilled people, disciplined execution, and a steadfast commitment to safety and quality.", icon: ShieldCheck },
              { title: "Our vision", text: "Be a trusted force in Pakistan’s energy infrastructure, recognized for reliable project delivery and long-term partnerships.", icon: ArrowUpRight },
              { title: "Our values", text: "Integrity, respect for people, practical teamwork, continuous improvement, and accountability in the field.", icon: Award },
            ].map((item) => {
              const Icon = item.icon;
              return <Reveal key={item.title} className="h-full"><article className="lift-card h-full rounded-md border border-border bg-background p-6 shadow-sm"><span className="grid h-12 w-12 place-items-center rounded-md bg-light-blue text-bright-blue"><Icon size={22} /></span><h3 className="mt-5 font-display text-xl font-semibold text-deep-blue">{item.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p></article></Reveal>;
            })}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Our journey" title="Milestones that shaped the work" description="Illustrative timeline. Replace each placeholder year and milestone with verified company history." /></Reveal>
          <div className="relative grid gap-5 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-5 hidden h-px bg-blue-line md:block" />
            {milestones.map((milestone) => <Reveal key={milestone.year}><article className="relative border-t-2 border-bright-blue bg-background pt-5 md:border-t-0 md:pt-0"><span className="mb-4 hidden h-3 w-3 rounded-full border-2 border-bright-blue bg-background md:block" /><p className="font-display text-2xl font-bold text-deep-blue">{milestone.year}</p><h3 className="mt-3 font-display text-base font-semibold text-deep-blue">{milestone.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{milestone.detail}</p></article></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-space bg-light-blue/60">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Leadership" title="Experienced leadership, ready to meet the team" description="Profile names and photographs are placeholders. Add approved biographies and portraits before publication." centered /></Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {leadershipRoles.map((role, index) => <Reveal key={role}><article className="rounded-md border border-border bg-background p-5 text-center shadow-sm"><div className="mx-auto grid aspect-[4/3] w-full max-w-[15rem] place-items-center rounded-md bg-light-blue text-deep-blue"><span className="grid h-20 w-20 place-items-center rounded-full border border-blue-line bg-background text-xl font-bold">{String(index + 1).padStart(2, "0")}</span></div><h3 className="mt-5 font-display text-lg font-semibold text-deep-blue">Name to be added</h3><p className="mt-1 text-sm text-bright-blue">{role}</p><p className="mt-3 text-xs text-muted-foreground">Portrait and biography placeholder</p></article></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal><div><p className="text-xs font-bold uppercase tracking-[0.13em] text-bright-blue">Certifications &amp; compliance</p><h2 className="mt-3 font-display text-3xl font-bold text-deep-blue">Quality and safety are built into the process.</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">Standards and certification information below is shown as a placeholder and must be confirmed before publication.</p><div className="mt-6 rounded-md border border-blue-line bg-light-blue p-5"><p className="font-display text-base font-semibold text-deep-blue">HSE policy</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Our intended approach is to plan work responsibly, protect people and the environment, and continuously improve safe site practices.</p></div></div></Reveal>
          <div className="grid gap-3 sm:grid-cols-3">{certifications.map((cert) => <Reveal key={cert.code}><article className="h-full border-t-2 border-bright-blue bg-background p-5 shadow-sm"><span className="grid h-10 w-10 place-items-center rounded-md bg-light-blue text-bright-blue"><Award size={20} /></span><p className="mt-5 font-display text-lg font-bold text-deep-blue">{cert.code}</p><h3 className="mt-1 text-sm font-semibold leading-5 text-foreground">{cert.name}</h3><p className="mt-3 text-xs leading-5 text-muted-foreground">{cert.note}</p></article></Reveal>)}</div>
        </div>
      </section>

      <section className="section-space bg-deep-blue text-primary-foreground">
        <div className="site-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal><img src={photos.welding} alt="Skilled industrial welder fabricating heavy process piping in a workshop" width={1536} height={1024} loading="lazy" className="aspect-[5/4] w-full rounded-md object-cover" /></Reveal>
          <Reveal><p className="text-xs font-bold uppercase tracking-[0.13em] text-primary-foreground/70">Our workforce</p><h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">The skilled hands behind critical infrastructure.</h2><p className="mt-5 text-sm leading-7 text-primary-foreground/75">Our dedicated labor force brings practical trade skills and site experience to complex project environments. Teams can include welders, fitters, riggers, engineers, foremen, and HSE professionals.</p><ul className="mt-6 grid gap-3 sm:grid-cols-2">{["Skilled welders", "Pipe fitters", "Riggers & technicians", "Engineers & supervisors"].map((item) => <li key={item} className="flex items-center gap-2 text-sm"><Check size={16} className="text-primary-foreground/80" />{item}</li>)}</ul></Reveal>
        </div>
      </section>
      <PageCta title="Let’s talk about your next project." description="Connect with our team to discuss your scope, workforce, and site requirements." />
    </>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageBanner eyebrow="Services" title="Industrial capability for every stage of delivery" description="Construction, fabrication, workforce, and project services for oil and gas infrastructure across Pakistan." image={photos.welding} imageAlt="Industrial welder working on a large pipe spool in a fabrication facility" />
      <section className="section-space">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Service portfolio" title="Practical expertise across the project lifecycle" description="Open a service to review the scope areas our teams can support." /></Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {serviceAreas.map((service, index) => <Reveal key={service.title} className="h-full"><ServiceCard service={service} index={index} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-space section-grid">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="How we work" title="A considered process, from first conversation to handover" description="Clear stages help teams align scope, resources, quality, and site execution." centered /></Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return <Reveal key={step.title}><article className="h-full border-l-2 border-bright-blue bg-background p-5"><div className="flex items-center justify-between gap-3"><span className="grid h-11 w-11 place-items-center rounded-md bg-light-blue text-bright-blue"><Icon size={21} /></span><span className="font-display text-xl font-bold text-blue-line">0{index + 1}</span></div><h3 className="mt-5 font-display text-lg font-semibold text-deep-blue">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p></article></Reveal>;
            })}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal><SectionHeading eyebrow="Questions" title="Good to know" description="Common questions about our service coverage and project support." /></Reveal>
          <Reveal>
            <Accordion type="single" collapsible className="w-full border-t border-border">
              {faqs.map((faq, index) => <AccordionItem key={faq.question} value={`faq-${index}`} className="border-border"><AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-deep-blue hover:no-underline">{faq.question}</AccordionTrigger><AccordionContent className="pb-5 text-sm leading-7 text-muted-foreground">{faq.answer}</AccordionContent></AccordionItem>)}
            </Accordion>
          </Reveal>
        </div>
      </section>
      <PageCta title="Need a team for your next scope?" description="Tell us about your project and we’ll help identify the right service approach." />
    </>
  );
}

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const visibleProjects = projects.filter((project) => activeCategory === "All" || project.category === activeCategory);

  return (
    <>
      <PageBanner eyebrow="Projects" title="Built for demanding industrial environments" description="Representative profiles across pipeline, plant, tank, structural, and maintenance work. Project details are editable placeholders for approved references." image={photos.pipeline} imageAlt="Industrial pipeline construction across open terrain with field crews and cranes" />
      <section className="section-space">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Representative work" title="Project portfolio" description="Select a category to explore illustrative project profiles. Replace these examples with verified client-approved project details." /></Reveal>
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => <Button key={category} type="button" size="sm" variant={activeCategory === category ? "default" : "outline"} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</Button>)}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            {visibleProjects.map((project) => <Reveal key={project.title} className="h-full"><ProjectCard project={project} /></Reveal>)}
          </div>
          {visibleProjects.length === 0 ? <p className="py-14 text-center text-sm text-muted-foreground">No project profiles are available in this category.</p> : null}
        </div>
      </section>
      <PageCta title="Planning a project in Pakistan?" description="Talk with Terraforma about pipeline, plant, tank, structural, or maintenance work." />
    </>
  );
}

export function WhyUsPage() {
  return (
    <>
      <PageBanner eyebrow="Why Terraforma" title="Safety, quality, and delivery discipline" description="A practical approach for oil and gas projects, supported by experienced people and a dedicated workforce." image={photos.team} imageAlt="Engineers in safety gear reviewing industrial construction work beside a large process tank" />
      <section className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <Reveal><img src={photos.team} alt="Site engineers in hard hats discussing construction work in front of process equipment" width={1536} height={1024} loading="lazy" className="aspect-[5/4] w-full rounded-md object-cover" /></Reveal>
          <Reveal><p className="text-xs font-bold uppercase tracking-[0.13em] text-bright-blue">Health, safety &amp; environment</p><h2 className="mt-3 font-display text-3xl font-bold leading-tight text-deep-blue sm:text-4xl">Every safe job starts before the work begins.</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">Our intended HSE approach begins with work planning, clear roles, and active site supervision. Toolbox talks, hazard reviews, permit coordination, and practical field checks support safer execution.</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{["Risk-aware planning", "Site inductions & toolbox talks", "Permit-to-work coordination", "Environmental care"].map((item) => <p key={item} className="flex items-start gap-2 text-sm font-medium text-deep-blue"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-bright-blue" />{item}</p>)}</div><p className="mt-5 text-xs leading-5 text-muted-foreground">HSE policy details and certifications should be reviewed and confirmed before publication.</p></Reveal>
        </div>
      </section>

      <section className="section-space section-grid">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Quality assurance" title="Check the details that protect the result" description="A structured, stage-by-stage approach supports consistent workmanship and traceable delivery." centered /></Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Work packs & inspection plans", "Material traceability", "In-process quality checks", "Records & handover"].map((step, index) => <Reveal key={step}><article className="h-full border-t-2 border-bright-blue bg-background p-5"><span className="text-xs font-bold uppercase tracking-[0.1em] text-bright-blue">Stage 0{index + 1}</span><h3 className="mt-3 font-display text-lg font-semibold leading-6 text-deep-blue">{step}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Confirm the project scope and applicable inspection requirements with the client team.</p></article></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <Reveal><p className="text-xs font-bold uppercase tracking-[0.13em] text-bright-blue">Our people</p><h2 className="mt-3 font-display text-3xl font-bold leading-tight text-deep-blue sm:text-4xl">A dedicated labor force, ready for the field.</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">Welders, fitters, riggers, foremen, engineers, and HSE officers bring the practical capability needed to deliver industrial scopes. Mobilization and team composition are planned around site conditions and work fronts.</p><div className="mt-7 grid gap-4 sm:grid-cols-2">{[{ icon: UsersRound, title: "Trade capability", text: "Skilled, site-ready technical labor." }, { icon: BriefcaseBusiness, title: "On-site leadership", text: "Experienced field supervision and coordination." }, { icon: Award, title: "Training focus", text: "Induction and task-specific awareness." }, { icon: HardHat, title: "Safety culture", text: "A shared responsibility across the team." }].map((item) => { const Icon = item.icon; return <div key={item.title} className="flex gap-3 border-t border-blue-line pt-4"><Icon size={19} className="mt-0.5 shrink-0 text-bright-blue" /><div><h3 className="font-display text-sm font-semibold text-deep-blue">{item.title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{item.text}</p></div></div>; })}</div></Reveal>
          <Reveal><img src={photos.welding} alt="Industrial welder and fitters working together on a piping assembly" width={1536} height={1024} loading="lazy" className="aspect-[5/4] w-full rounded-md object-cover" /></Reveal>
        </div>
      </section>

      <section className="section-space bg-light-blue/65">
        <div className="site-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal><SectionHeading eyebrow="Equipment & machinery" title="The right resources for safe, efficient work" description="Equipment availability and scope should be confirmed for each project and site." /></Reveal>
          <div className="grid gap-4 sm:grid-cols-3">{[{ icon: Wrench, title: "Welding & fabrication", text: "Tools and equipment for controlled fabrication work." }, { icon: Truck, title: "Lifting & handling", text: "Planned site support for materials and equipment." }, { icon: Construction, title: "Access & site works", text: "Resources coordinated around the work front." }].map((item) => { const Icon = item.icon; return <Reveal key={item.title}><article className="h-full border border-border bg-background p-5 shadow-sm"><span className="grid h-11 w-11 place-items-center rounded-md bg-light-blue text-bright-blue"><Icon size={20} /></span><h3 className="mt-4 font-display text-base font-semibold text-deep-blue">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p></article></Reveal>; })}</div>
        </div>
      </section>
      <PageCta title="Looking for a reliable project partner?" description="Discuss your safety, quality, workforce, and equipment needs with Terraforma." />
    </>
  );
}

export function CareersPage() {
  return (
    <>
      <PageBanner eyebrow="Careers" title="Build your career with Terraforma" description="Bring your experience to Pakistan’s energy infrastructure. Join a team that values practical skill, safe work, and growth." image={photos.welding} imageAlt="Skilled welder working on a steel pipe at a fabrication facility" />
      <section className="section-space">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Why work with us" title="Make your skills count where the work matters" description="Grow through hands-on project experience, a safety-first culture, and a team that works together in the field." centered /></Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[{ title: "Meaningful work", text: "Support infrastructure that powers essential industries.", icon: BriefcaseBusiness }, { title: "Skill development", text: "Build capability across diverse project environments.", icon: Award }, { title: "Safety culture", text: "Work with care, clear expectations, and shared responsibility.", icon: ShieldCheck }, { title: "Team growth", text: "Learn from experienced colleagues and field leaders.", icon: UsersRound }].map((item) => { const Icon = item.icon; return <Reveal key={item.title}><article className="h-full border border-border bg-background p-5 shadow-sm"><span className="grid h-11 w-11 place-items-center rounded-md bg-light-blue text-bright-blue"><Icon size={21} /></span><h3 className="mt-4 font-display text-base font-semibold text-deep-blue">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p></article></Reveal>; })}
          </div>
        </div>
      </section>

      <section className="section-space section-grid">
        <div className="site-container grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal><SectionHeading eyebrow="Open positions" title="Explore the opportunities" description="Position details shown are placeholders. Confirm current openings before sharing publicly." /></Reveal>
          <Reveal>
            <div className="border-t border-blue-line">
              {jobOpenings.map((job, index) => <details key={job.title} className="group border-b border-blue-line bg-background/60 px-4 open:bg-background"><summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 [&::-webkit-details-marker]:hidden"><span><span className="block font-display text-base font-semibold text-deep-blue">{job.title}</span><span className="mt-1 block text-xs text-muted-foreground">{job.type} · Placeholder opening</span></span><ChevronDown size={18} className="text-bright-blue transition-transform group-open:rotate-180" /></summary><div className="pb-5"><p className="text-sm leading-6 text-muted-foreground">{job.detail}</p><a href="#application" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-bright-blue">Apply for this role <ArrowRight size={15} /></a></div><span className="sr-only">Position {index + 1}</span></details>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="application" className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal><div className="lg:sticky lg:top-28"><p className="text-xs font-bold uppercase tracking-[0.13em] text-bright-blue">Apply to join</p><h2 className="mt-3 font-display text-3xl font-bold leading-tight text-deep-blue">Tell us where you can make a difference.</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">Share your experience and the role you’re interested in. Application details are not sent or stored in this preview.</p><div className="mt-6 border-l-2 border-bright-blue bg-light-blue p-5"><p className="text-sm leading-6 text-deep-blue">Send your CV directly to{" "}<a className="font-semibold text-bright-blue underline underline-offset-4" href={`mailto:${contactDetails.hrEmail}`}>{contactDetails.hrEmail}</a></p></div></div></Reveal>
          <Reveal><div className="rounded-md border border-border bg-background p-5 shadow-sm sm:p-8"><CareersForm /></div></Reveal>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const mapQuery = encodeURIComponent("Bahria Enclave, Sector G, Islamabad, Pakistan");
  // Keyless embed: no API key to leak, restrict or be billed for.
  const mapUrl = `https://maps.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <>
      <PageBanner eyebrow="Contact us" title="Let’s discuss your next project" description="Connect with Terraforma Engineering about oil and gas construction, technical workforce, or project support in Pakistan." image={photos.refinery} imageAlt="Industrial refinery facility at dusk, with process towers and steel piping" />
      <section className="section-space">
        <div className="site-container">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[{ icon: Phone, label: "Call our team", value: contactDetails.phone, href: contactDetails.phoneHref }, { icon: Mail, label: "Project enquiries", value: contactDetails.contactEmail, href: `mailto:${contactDetails.contactEmail}` }, { icon: Mail, label: "Careers & HR", value: contactDetails.hrEmail, href: `mailto:${contactDetails.hrEmail}` }, { icon: MapPin, label: "Office address", value: contactDetails.address, href: "#office-map" }].map((item) => { const Icon = item.icon; return <Reveal key={item.label}><a href={item.href} className="lift-card flex h-full gap-3 border border-border bg-background p-5 shadow-sm"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-light-blue text-bright-blue"><Icon size={18} /></span><span className="min-w-0"><span className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">{item.label}</span><span className="mt-2 block break-words text-sm font-semibold leading-6 text-deep-blue">{item.value}</span></span></a></Reveal>; })}
          </div>
        </div>
      </section>

      <section className="section-space bg-light-blue/60">
        <div className="site-container grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <Reveal><div><p className="text-xs font-bold uppercase tracking-[0.13em] text-bright-blue">Send an enquiry</p><h2 className="mt-3 font-display text-3xl font-bold text-deep-blue">Share a few project details.</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">The more we know about the scope and schedule, the better we can direct your enquiry.</p><div className="mt-7 rounded-md border border-border bg-background p-5 shadow-sm sm:p-7"><ContactForm /></div></div></Reveal>
          <Reveal><div className="space-y-5"><div id="office-map" className="overflow-hidden rounded-md border border-border bg-background shadow-sm"><iframe title="Map showing Bahria Enclave, Sector G, Islamabad" src={mapUrl} width="100%" height="380" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="block h-[19rem] w-full border-0" /></div><div className="grid gap-4 sm:grid-cols-2"><article className="border-t-2 border-bright-blue bg-background p-5"><span className="grid h-10 w-10 place-items-center rounded-md bg-light-blue text-bright-blue"><Clock3 size={19} /></span><h3 className="mt-4 font-display text-base font-semibold text-deep-blue">Office hours</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{contactDetails.officeHours}</p><p className="mt-1 text-xs text-muted-foreground">Editable placeholder</p></article><article className="border-t-2 border-bright-blue bg-background p-5"><span className="grid h-10 w-10 place-items-center rounded-md bg-light-blue text-bright-blue"><MapPin size={19} /></span><h3 className="mt-4 font-display text-base font-semibold text-deep-blue">Visit our office</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{contactDetails.address}</p></article></div></div></Reveal>
        </div>
      </section>
      <PageCta title="Prefer to speak with someone?" description={`Call Terraforma Engineering on ${contactDetails.phone} during office hours.`} buttonLabel="Call Terraforma" href={contactDetails.phoneHref} />
    </>
  );
}