import nixlabOverview from "../public/projects/nixlab-overview.webp";
import ieeeHome from "../public/projects/ieee-home.webp";
import ieeeEvents from "../public/projects/ieee-events.webp";
import lukatCutout from "../public/projects/lukat-cutout.webp";
import lukatPrototype from "../public/projects/lukat-prototype.webp";
import lukatGif from "../public/projects/lukat-gif.webp";
import lukatAlbum from "../public/projects/lukat-album.webp";
import lukatLibrary from "../public/projects/lukat-library.webp";
import lukatEditor from "../public/projects/lukat-editor.webp";
import solvex0 from "../public/projects/solvex.png";
import solvex1 from "../public/projects/solvex1.png";
import solvex2 from "../public/projects/solvex2.png";
import solvex3 from "../public/projects/solvex3.png";
import solvex4 from "../public/projects/solvex4.png";
import solvex5 from "../public/projects/solvex5.png";
import solvex6 from "../public/projects/solvex6.png";

import engden0 from "../public/projects/engden0.png";
import engden1 from "../public/projects/engden1.png";
import engden2 from "../public/projects/engden2.png";
import engden3 from "../public/projects/engden3.png";
import engden4 from "../public/projects/engden4.png";
import engden5 from "../public/projects/engden5.png";

import typologyden0 from "../public/projects/typologyden.png";
import typologyden1 from "../public/projects/typologyden1.png";
import typologyden2 from "../public/projects/typologyden2.png";
// typologyden3 is missing in the public/projects folder
import typologyden4 from "../public/projects/typologyden4.png";
import typologyden5 from "../public/projects/typologyden5.png";

import homelab0 from "../public/projects/homelab_proxmox_playground.png";
import homelab1 from "../public/projects/homelab_cloudflare.png";
import homelab2 from "../public/projects/homelab_omv_backup.png";

import gdg0 from "../public/projects/gdg_golang_workshop_instructor.png";
import objectDetection0 from "../public/projects/object_detection_application.png";

import dardexyPrinter from "../public/projects/dardexy-printer.webp";
import dardexyGantry from "../public/projects/dardexy-gantry.webp";
import dardexyToolhead from "../public/projects/dardexy-toolhead.webp";
import dardexyEnclosure from "../public/projects/dardexy-enclosure.webp";

export interface Project {
  title: string;
  status?: string;
  hidden?: boolean;
  imageCaptions?: string[];
  description: string;
  why: string;
  usefulness: string;
  detailedAnalysis: string[];
  skills: string[];
  imagePaths: string[];
  links: {
    label: string;
    url: string;
    type: "github" | "linkedin" | "website" | "other";
  }[];
}

export const projects: Project[] = [
  {
    title: "Lukat",
    status: "In development · hardware + mobile",
    description:
      "A wireless display controlled by a mobile app. Art, GIFs, and album covers.",
    usefulness:
      "A wearable canvas for a bit of personality—because headphones can have interests too. The mobile app and working display prototype are being developed together; a compact headphone mount is planned.",
    why: "I wanted to bring a small digital canvas into the physical world. Lukat connects the mobile experience, image preparation, wireless transfer, and embedded playback as one product.",
    detailedAnalysis: [
      "Built a companion Android app with content selection, a drawing editor, GIF controls, and a saved library.",
      "Connected the app to an ESP32-powered round display over Bluetooth Low Energy.",
      "Worked on image preparation, transfer integrity, storage, and playback under device constraints.",
      "Designed around a future compact headphone mount; the gallery shows the actual display prototype and companion app.",
    ],
    skills: [
      "ESP32",
      "Bluetooth LE",
      "React",
      "Rust",
      "Tauri",
      "PlatformIO",
      "Embedded systems",
    ],
    imagePaths: [
      lukatCutout,
      lukatPrototype,
      lukatGif,
      lukatAlbum,
      lukatEditor,
      lukatLibrary,
    ],
    imageCaptions: [
      "Photographic cutout of the working Lukat display",
      "Actual working round-display prototype",
      "Actual app · GIF selection and compression controls",
      "Actual app · album artwork controls",
      "Actual app · custom drawing editor",
      "Actual app · saved content library",
    ],
    links: [],
  },
  {
    title: "Nixlab",
    status: "Release candidate · infrastructure",
    description:
      "Repeatable home-server setup and management. Release candidate.",
    why: "Running a home server involves more than getting an application online. I’m building Nixlab to make setup, configuration changes, and recovery easier to understand and repeat.",
    usefulness:
      "Designed to reduce manual setup and make the next change easier to manage. Currently a single-host release candidate; physical installation and recovery still require commissioning checks.",
    detailedAnalysis: [
      "Created a single-command installation workflow with checks and support for resuming interrupted work.",
      "Built a host administration portal and documentation, while retaining established tools for managing virtual machines and containers.",
      "Made backup, rollback boundaries, and recovery procedures explicit rather than treating a successful installation as the finish line.",
    ],
    skills: ["NixOS", "Incus", "KVM/QEMU", "Docker Compose", "Automation"],
    imagePaths: [nixlabOverview],
    imageCaptions: [
      "GitHub project overview · public website unavailable at capture time",
    ],
    links: [
      {
        label: "Source code",
        url: "https://github.com/OmarDardery/nixlab",
        type: "github",
      },
      {
        label: "Project & docs",
        url: "https://nixlab.dardery.work/",
        type: "website",
      },
    ],
  },
  {
    title: "IEEE EUI Website",
    status: "Web product · community",
    description: "Events, societies, and team pages for IEEE EUI.",
    why: "A student organization needs a website that remains manageable as its team and events change. The structure keeps event pages consistent and content updates straightforward.",
    usefulness:
      "Helps visitors discover the branch’s activities and gives maintainers a clear way to publish new events.",
    detailedAnalysis: [
      "Organized event listings with search, sorting, society filters, and event status indicators.",
      "Created a shared page structure so each event can have its own content without losing consistency.",
      "Kept content in the repository, with documented update steps and image optimization for maintainers.",
    ],
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Content structure"],
    imagePaths: [ieeeHome, ieeeEvents],
    imageCaptions: [
      "Live IEEE EUI website · homepage",
      "Live IEEE EUI website · searchable event directory",
    ],
    links: [
      {
        label: "Live site",
        url: "https://ieee-website-eta-nine.vercel.app/",
        type: "website",
      },
      {
        label: "Source code",
        url: "https://github.com/OmarDardery/ieee-website",
        type: "github",
      },
    ],
  },
  {
    title: "Solvex",
    description:
      "Connects students and professors through research and internship opportunities.",
    why: "I started with React plus Go, but maintaining Docker Compose and a VM setup became heavy. I moved to Next.js because Vercel hosting is simpler and the project is easier to maintain long-term after graduation. Cloudflare made domain and tunneling management faster, and Resend had the best free tier for custom-domain email delivery with better inbox placement.",
    usefulness:
      "Brings research and internship opportunities into one place so students and professors can connect more easily.",
    detailedAnalysis: [
      "Migrated the architecture from React plus Go to a Next.js-first stack to reduce operational overhead and speed up iteration.",
      "Handled Prisma with TypeScript and managed database migrations to keep schema changes controlled across releases.",
      "Implemented SEO-focused structure for better discoverability and stronger organic reach for the club.",
      "Prioritized fast delivery without sacrificing maintainability, with a design ready to scale as the platform grows.",
    ],
    skills: [
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "SEO",
      "Resend",
      "Cloudflare",
      "TypeScript",
    ],
    imagePaths: [solvex0, solvex1, solvex2, solvex3, solvex4, solvex5, solvex6],
    links: [
      {
        label: "Live Site",
        url: "https://www.solvex-eui.org/",
        type: "website",
      },
    ],
  },
  {
    title: "Dardexy 3D Printer",
    status: "In design · 3D printer build",
    description:
      "My HyperCube 300 rebuilt as a linear-rail CoreXY printer, with every part modelled in code.",
    why: "My HyperCube 300 V2 ran on smooth rods. I am converting it to a ZeroG Mercury One.1 gantry on linear rails, with a new Z axis, my own toolhead and an acrylic enclosure, and I wanted every change checked in CAD before I cut or print anything.",
    usefulness:
      "Anyone with the same frame can follow the build: the site has a 3D model of the whole machine, an assembly guide and a priced parts list from shops in Cairo. A smaller 200 mm version shares almost every printed part.",
    detailedAnalysis: [
      "Wrote the CAD as Python scripts that generate the printed parts, so a change to one size updates every part that depends on it.",
      "Designed a four-part toolhead that clamps the belts and holds the hotend, both fans and the bed probe. It is modelled and checked but not printed yet.",
      "Wrote collision checks that run on every change: no part hits another part or a screw, and every screw can be reached with a driver.",
      "Built a web viewer with GitHub Actions that shows the full machine in 3D, animates the belts and moves the bed through its travel.",
      "Tuned the Klipper firmware and OrcaSlicer profiles for 250 mm/s and 7000 mm/s² on the printer as it runs today.",
    ],
    skills: [
      "Python",
      "CAD",
      "Klipper",
      "OrcaSlicer",
      "Three.js",
      "GitHub Actions",
      "3D printing",
    ],
    imagePaths: [
      dardexyPrinter,
      dardexyGantry,
      dardexyToolhead,
      dardexyEnclosure,
    ],
    imageCaptions: [
      "Render · the full printer from the build site's 3D model",
      "Render · the CoreXY gantry on three linear rails",
      "Render · the four-part hex-clamp toolhead",
      "Render · the acrylic enclosure and its cut panels",
    ],
    links: [
      {
        label: "Source code",
        url: "https://github.com/OmarDardery/Dardexy-3d-printer",
        type: "github",
      },
      {
        label: "Build site & 3D model",
        url: "https://omardardery.github.io/Dardexy-3d-printer/",
        type: "website",
      },
    ],
  },
  {
    title: "Tasbeeh Counter",
    status: "Android app",
    description:
      "An Android app that counts tasbeeh from a floating bubble over any other app.",
    why: "I wanted to keep count of tasbeeh while using my phone for other things, without opening a separate app each time.",
    usefulness:
      "The counter stays on screen over whatever app is open, so a tap adds one and the count is always visible. It works in Arabic and English.",
    detailedAnalysis: [
      "A floating bubble over other apps: tap to add one, drag to move it, long-press for a menu.",
      "Counts in the tasbeeh cycle of 33, 33 and 34, or as one open-ended count.",
      "The volume keys can count too, so the screen doesn't have to be touched.",
      "Keeps a daily history of counts.",
      "Shows the count in a pill at the top of the screen and, from version 1.1, as a Live Update chip in the Android 16 status bar.",
    ],
    skills: ["Kotlin", "Android"],
    imagePaths: [],
    links: [],
  },
  {
    title: "EngDen",
    hidden: true,
    description:
      "A study platform where university students can find past questions, practice topic-based quizzes, and keep revision material organized.",
    why: "Django gave me a secure and reliable backend foundation for authentication and content workflows, while React kept the frontend flexible. Cloudflare tunneling made self-hosting practical with safer exposure and easier routing.",
    usefulness:
      "Gives students a focused way to practice and revisit course material without searching through scattered files.",
    detailedAnalysis: [
      "Built an MCQ-centric study flow so students can review subjects quickly with focused sessions.",
      "Implemented secure university-email oriented access control to keep the platform trusted and scoped.",
      "Integrated AI-assisted content monitoring to improve question quality and reduce noisy material.",
      "Designed the system around scalable data organization so new subjects and content can be added cleanly.",
    ],
    skills: [
      "Django",
      "React",
      "PostgreSQL",
      "Cloudinary",
      "SendGrid",
      "Cloudflare",
    ],
    imagePaths: [engden0, engden1, engden2, engden3, engden4, engden5],
    links: [
      {
        label: "GitHub Repo",
        url: "https://github.com/OmarDardery/student-database",
        type: "github",
      },
      {
        label: "Live Site",
        url: "https://engden.dardery.work",
        type: "website",
      },
    ],
  },
  {
    title: "TypologyDen",
    description: "An interactive personality quiz for exploring career ideas.",
    why: "I chose React with Supabase to move quickly while keeping the stack clean and maintainable. Gemini API added an AI verification layer to improve response consistency and reduce noisy personality outcomes.",
    usefulness:
      "Designed to make career exploration more approachable. Suggestions are prompts for reflection rather than validated career assessments.",
    detailedAnalysis: [
      "Designed the personality flow around Jungian cognitive functions instead of surface-level MBTI labels.",
      "Built a weighted recommendation model to map personality patterns into job-fit suggestions.",
      "Added AI-backed consistency checks to catch contradictions and improve result confidence.",
      "Kept the system modular so scoring logic and recommendations can scale with future data.",
    ],
    skills: ["React", "Supabase", "Gemini API", "Tailwind CSS"],
    imagePaths: [
      typologyden0,
      typologyden1,
      typologyden2,
      typologyden4,
      typologyden5,
    ],
    links: [
      {
        label: "GitHub Repo",
        url: "https://github.com/OmarDardery/typologyden",
        type: "github",
      },
      {
        label: "Live Site",
        url: "https://typologyden.dardery.work",
        type: "website",
      },
    ],
  },
  {
    title: "Homelab & Proxmox",
    description: "An old laptop turned into a self-hosted server.",
    why: "I used Proxmox because it is one of the best free open-source hypervisors for hands-on infrastructure learning. Pairing Docker and lightweight containerized services improved resource efficiency and made deployments simpler to manage.",
    usefulness:
      "Acts as a real-world playground for CI/CD, backup strategy, networking, and self-hosted AI services while keeping costs low.",
    detailedAnalysis: [
      "Set up a bare-metal Proxmox environment on older hardware to maximize learning per resource.",
      "Deployed containerized services to test operational patterns similar to production systems.",
      "Used Jenkins to practice automated build and deployment flows.",
      "Integrated backup and service isolation workflows to improve reliability and recovery readiness.",
    ],
    skills: ["Proxmox", "Docker", "Jenkins", "FastAPI", "Cloudflare", "OMV"],
    imagePaths: [homelab0, homelab1, homelab2],
    links: [
      {
        label: "Post: Cloud Homelab",
        url: "https://www.linkedin.com/posts/omar-el-dardery-96924b2a2_ive-spent-these-past-two-weeks-on-the-cloud-activity-7429954524930310144-XcIS",
        type: "linkedin",
      },
      {
        label: "Post: Proxmox Workflow",
        url: "https://www.linkedin.com/posts/omar-el-dardery-96924b2a2_ever-had-issues-dualbooting-linux-distros-activity-7438356337203376128-dSKc",
        type: "linkedin",
      },
    ],
  },
  {
    title: "GDG Golang Workshop",
    description: "A hands-on introduction to Go and backend development.",
    why: "I focused on Go because it is practical for backend performance and modern infrastructure tooling. Starting with Git and Linux basics made the workshop accessible for students with mixed backgrounds.",
    usefulness:
      "The workshop gave students a practical path into backend and DevOps by combining fundamentals with production-oriented thinking.",
    detailedAnalysis: [
      "Taught GitHub and Git workflows so participants could collaborate with real version-control habits.",
      "Covered core Go syntax and structuring patterns for maintainable code.",
      "Introduced concurrency with waitgroups and resource management principles.",
      "Connected language concepts to scalability and system design thinking for real-world backend work.",
    ],
    skills: ["Go (Golang)", "Linux", "Git", "Concurrency"],
    imagePaths: [gdg0],
    links: [
      {
        label: "LinkedIn Post",
        url: "https://www.linkedin.com/posts/omar-el-dardery-96924b2a2_ive-spent-these-past-two-weeks-on-the-cloud-activity-7429954524930310144-XcIS",
        type: "linkedin",
      },
    ],
  },
  {
    title: "Object Detection App",
    description: "Live object detection in a browser.",
    why: "FastAPI with WebSockets gave me a clean path for low-latency streaming, while YOLOv8 offered strong practical detection performance for real-time use cases.",
    usefulness:
      "Provides accessible real-time computer vision through a web interface, useful for experimentation and deployment-oriented AI workflows.",
    detailedAnalysis: [
      "Built a real-time inference pipeline that streams detections with minimal delay.",
      "Connected backend inference and frontend rendering through WebSocket transport.",
      "Focused on delivery speed and maintainable structure to support future model and feature upgrades.",
      "Applied system design trade-offs between throughput, latency, and deployment simplicity.",
    ],
    skills: ["FastAPI", "YOLOv8", "WebSockets", "Python"],
    imagePaths: [objectDetection0],
    links: [
      {
        label: "Ask me about this project",
        url: "mailto:oadardery@gmail.com?subject=Object%20Detection%20project",
        type: "other",
      },
    ],
  },
];
