import {
  Activity,
  BadgeCheck,
  Building2,
  ClipboardCheck,
  Cog,
  Construction,
  DraftingCompass,
  Factory,
  Flame,
  HardHat,
  HeartHandshake,
  Layers3,
  LifeBuoy,
  MapPinned,
  PackageCheck,
  Pipette,
  ShieldCheck,
  Truck,
  UsersRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import refineryPhoto from "@/assets/terraforma/refinery-dusk.jpg";
import pipelinePhoto from "@/assets/terraforma/pipeline-landscape.jpg";
import weldingPhoto from "@/assets/terraforma/welding-team.jpg";
import teamPhoto from "@/assets/terraforma/tank-construction.jpg";

export const photos = {
  refinery: refineryPhoto,
  pipeline: pipelinePhoto,
  welding: weldingPhoto,
  team: teamPhoto,
};

export const contactDetails = {
  phone: "051-6128756",
  phoneHref: "tel:0516128756",
  topEmail: "info@terraformapk.com",
  contactEmail: "info@terraformapk.com",
  hrEmail: "hr@terraformapk.com",
  address: "Plaza 59, Office 302, Sector G, Bahria Enclave, Islamabad, Pakistan",
    officeHours: "Monday to Friday, 9:00 AM to 5:00 PM",
} as const;

export const serviceAreas: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Oil & Gas Plant Construction",
    description: "End-to-end construction for process facilities, utilities, and brownfield expansions.",
    icon: Factory,
  },
  {
    title: "Pipeline Construction & Installation",
    description: "Field-proven pipeline installation, tie-ins, testing, and commissioning support.",
    icon: Pipette,
  },
  {
    title: "Mechanical Erection & Fabrication",
    description: "Reliable erection and fabrication for equipment, process systems, and plant packages.",
    icon: Cog,
  },
  {
    title: "Structural Steel Works",
    description: "Shop and site delivery for platforms, pipe racks, access ways, and support steel.",
    icon: Construction,
  },
  {
    title: "Storage Tank Construction",
    description: "Tank construction and rehabilitation managed around safety and quality controls.",
    icon: Layers3,
  },
  {
    title: "Civil & Foundation Works",
    description: "Site preparation, equipment foundations, concrete works, and supporting infrastructure.",
    icon: Building2,
  },
  {
    title: "Piping Fabrication & Welding",
    description: "Controlled fabrication and qualified welding for industrial piping systems.",
    icon: Flame,
  },
  {
    title: "Maintenance, Shutdown & Turnaround",
    description: "Planned and responsive maintenance support for critical operating facilities.",
    icon: Wrench,
  },
  {
    title: "Industrial Contracting & Project Management",
    description: "Coordinated project delivery with clear field leadership and progress oversight.",
    icon: ClipboardCheck,
  },
  {
    title: "Manpower Supply & Technical Labor",
    description: "Skilled welders, fitters, riggers, operators, and engineers for project teams.",
    icon: UsersRound,
  },
];

export const serviceDetails: Record<string, string[]> = {
  "Oil & Gas Plant Construction": [
    "Process plant and utility construction",
    "Brownfield tie-ins and facility upgrades",
    "Construction coordination through handover",
  ],
  "Pipeline Construction & Installation": [
    "Right-of-way and field installation support",
    "Welding, coating, lowering, and tie-in coordination",
    "Inspection, testing, and reinstatement support",
  ],
  "Mechanical Erection & Fabrication": [
    "Static and rotating equipment installation",
    "Skid, package, and equipment setting",
    "Alignment, inspection, and commissioning readiness",
  ],
  "Structural Steel Works": [
    "Pipe racks, platforms, and access structures",
    "Shop fabrication and site erection",
    "Fit-up, bolting, welding, and dimensional checks",
  ],
  "Storage Tank Construction": [
    "New tank construction and modifications",
    "Shell, roof, floor, and appurtenance work",
    "Inspection coordination and closeout documentation",
  ],
  "Civil & Foundation Works": [
    "Site development and grading",
    "Equipment foundations and concrete structures",
    "Underground utilities and reinstatement",
  ],
  "Piping Fabrication & Welding": [
    "Spool fabrication and installation",
    "Qualified welding and traceable material control",
    "Dimensional, visual, and NDT coordination",
  ],
  "Maintenance, Shutdown & Turnaround": [
    "Shutdown and turnaround workforce planning",
    "Inspection-led repairs and replacement work",
    "Execution coordination within tight outage windows",
  ],
  "Industrial Contracting & Project Management": [
    "Site supervision and daily coordination",
    "Progress, schedule, and interface management",
    "Quality, safety, and turnover documentation",
  ],
  "Manpower Supply & Technical Labor": [
    "Skilled welders, fitters, riggers, and foremen",
    "Technical engineers and inspection personnel",
    "Mobilization planning and site-ready teams",
  ],
};

export const advantages: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "35+ years of expertise", description: "Decades of hands-on industrial construction experience.", icon: BadgeCheck },
  { title: "Dedicated workforce", description: "A committed in-house labor force built around the needs of the field.", icon: UsersRound },
  { title: "HSE-led execution", description: "Safety, health, and environmental care in every work plan.", icon: ShieldCheck },
  { title: "Dependable delivery", description: "Disciplined planning and close coordination from mobilization to handover.", icon: Activity },
  { title: "Quality assurance", description: "Clear inspections and documented checks at each critical stage.", icon: ClipboardCheck },
  { title: "Modern equipment", description: "Fit-for-purpose tools, machinery, and site resources.", icon: Truck },
];

export const projectCategories = ["All", "Pipelines", "Plants", "Tanks", "Structural", "Maintenance"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export const projects: {
  title: string;
  location: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  image: string;
  alt: string;
}[] = [
  {
    title: "Northern Gas Transmission Line",
    location: "Northern Pakistan",
    category: "Pipelines",
    summary: "Representative pipeline installation profile with field welding and commissioning support.",
    image: pipelinePhoto,
    alt: "Large steel pipeline being installed across a mountain valley in Pakistan",
  },
  {
    title: "Process Facility Expansion",
    location: "Punjab, Pakistan",
    category: "Plants",
    summary: "Illustrative plant expansion profile covering mechanical installation and site coordination.",
    image: refineryPhoto,
    alt: "Illuminated oil and gas process plant with steel pipe racks and towers",
  },
  {
    title: "Storage Tank Construction",
    location: "Karachi, Pakistan",
    category: "Tanks",
    summary: "Placeholder tank construction profile for inspection-ready industrial storage facilities.",
    image: teamPhoto,
    alt: "Engineers in safety gear inspecting steel storage tanks at an industrial site",
  },
  {
    title: "Steel Pipe Rack Erection",
    location: "Islamabad Capital Region",
    category: "Structural",
    summary: "Illustrative structural steel profile for access platforms and process-area supports.",
    image: teamPhoto,
    alt: "Construction engineers reviewing structural steel at an oil and gas facility",
  },
  {
    title: "Pipeline Welding & Tie-ins",
    location: "Khyber Pakhtunkhwa, Pakistan",
    category: "Maintenance",
    summary: "Representative maintenance profile for piping repairs and scheduled facility tie-ins.",
    image: weldingPhoto,
    alt: "Welder joining large industrial pipe inside a fabrication workshop",
  },
  {
    title: "Cross-Country Pipeline Corridor",
    location: "Balochistan, Pakistan",
    category: "Pipelines",
    summary: "Placeholder corridor profile spanning remote terrain with coordinated site crews.",
    image: pipelinePhoto,
    alt: "Pipeline corridor and construction crew on a dry plateau",
  },
];

export const homeServices = serviceAreas.slice(0, 6);

export const processSteps: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Consultation", description: "Understand scope, site conditions, and project priorities.", icon: HeartHandshake },
  { title: "Planning & design", description: "Set the execution approach, resources, and quality controls.", icon: DraftingCompass },
  { title: "Procurement", description: "Coordinate materials, equipment, and workforce readiness.", icon: PackageCheck },
  { title: "Execution", description: "Deliver the work through disciplined field supervision.", icon: HardHat },
  { title: "Quality inspection", description: "Verify workmanship and close out required records.", icon: ClipboardCheck },
  { title: "Handover", description: "Complete documentation and support a clear transition.", icon: LifeBuoy },
];

export const faqs = [
  {
    question: "Which areas of Pakistan do you serve?",
    answer: "Terraforma Engineering supports industrial construction and contracting projects across Pakistan. Share your project location so the team can review mobilization requirements.",
  },
  {
    question: "Can Terraforma provide a dedicated site workforce?",
    answer: "Yes. Skilled welders, fitters, riggers, engineers, and other technical personnel can be planned around the scope and schedule of a project.",
  },
  {
    question: "Do you undertake shutdown and turnaround work?",
    answer: "Shutdown, turnaround, and maintenance support are among the service areas. The approach is scoped around outage windows, work fronts, and site requirements.",
  },
  {
    question: "How can I request a project quotation?",
    answer: "Use the contact form or call 051-6128756. Include the project location, scope, and expected schedule so the team can follow up.",
  },
];

export const milestones = [
  { year: "1991*", title: "Company beginnings", detail: "Placeholder milestone — confirm the founding year and company history." },
  { year: "2005*", title: "Growing field capability", detail: "Placeholder milestone — add a confirmed project or capability expansion." },
  { year: "2016*", title: "Broader industrial delivery", detail: "Placeholder milestone — replace with a verified company achievement." },
  { year: "2026*", title: "Building what comes next", detail: "Placeholder milestone — update with the current strategic direction." },
];

export const leadershipRoles = ["Managing Director", "Operations Director", "HSE & Quality Lead"];

export const certifications = [
  { code: "ISO 9001", name: "Quality management", note: "Certification status to confirm" },
  { code: "ISO 14001", name: "Environmental management", note: "Certification status to confirm" },
  { code: "ISO 45001", name: "Occupational health & safety", note: "Certification status to confirm" },
];

export const jobOpenings = [
  { title: "Site Engineer", type: "Project site", detail: "Coordinate daily field activities, progress reporting, and technical interfaces." },
  { title: "Welding Inspector", type: "Quality", detail: "Support inspection plans, weld documentation, and field quality checks." },
  { title: "Pipe Fitter", type: "Skilled trade", detail: "Fit, align, and install industrial piping to approved drawings and work packs." },
  { title: "HSE Officer", type: "Safety", detail: "Support toolbox talks, site observations, and safe-work coordination." },
  { title: "Project Manager", type: "Project leadership", detail: "Lead planning, execution coordination, schedule tracking, and client communication." },
  { title: "Foreman", type: "Field supervision", detail: "Guide crews, coordinate work fronts, and maintain daily execution discipline." },
];

export const testimonials = [
  { quote: "A dependable field partner with a clear focus on safe, coordinated execution.", name: "Project client", role: "Illustrative placeholder feedback" },
  { quote: "The team brought practical experience and strong workforce coordination to site.", name: "Industrial partner", role: "Illustrative placeholder feedback" },
  { quote: "Consistent communication and attention to quality made a real difference.", name: "Project stakeholder", role: "Illustrative placeholder feedback" },
];
