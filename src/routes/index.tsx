import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { installChromeSprite } from "@/components/chrome-sprite";
import { siPython, siJavascript, siHtml5, siCss, siCplusplus, siMysql, siReact, siAngular, siVite, siJupyter } from "simple-icons";
import { ChromeBall } from "@/components/chrome-ball";
import { TechStack } from "@/components/tech-stack";
import { BeyondCode } from "@/components/beyond-code";
import { ProfileChat } from "@/components/profile-chat";
import portraitUrl from "@/assets/Pfp.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Benjamin Keter — Developer & Pianist" },
      { name: "description", content: "Programming student, pianist, and live musician building future projects for music and healthcare." },
      { property: "og:title", content: "Benjamin Keter — Developer & Pianist" },
      { property: "og:description", content: "Programming student, pianist, and live musician building future projects for music and healthcare." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const skills = [
  { name: "Python", path: siPython.path, about: "A friendly, readable language used for automation, data science and AI — my go-to for machine learning projects." },
  { name: "Jupyter", path: siJupyter.path, about: "Interactive notebooks that mix live Python code, charts and notes — perfect for experimenting with data and AI models." },
  { name: "JavaScript", path: siJavascript.path, about: "The language of the web. It makes pages interactive, and with Node it runs on servers too." },
  { name: "HTML", path: siHtml5.path, about: "The structure of every web page — headings, text, images and links." },
  { name: "CSS", path: siCss.path, about: "Styles the web: colors, layout, animation — like the chrome look of this site." },
  { name: "C++", path: siCplusplus.path, about: "A fast, powerful language used for games, audio software and anything where performance matters." },
  { name: "SQL", path: siMysql.path, about: "The language for asking databases questions — storing, finding and organizing data." },
  { name: "React", path: siReact.path, about: "A JavaScript library for building user interfaces out of reusable components." },
  { name: "Angular", path: siAngular.path, about: "Google's full framework for building large, structured web applications." },
  { name: "Vite", path: siVite.path, about: "A lightning-fast build tool that makes developing modern web apps feel instant." },
] as const;

const experience = [
  { place: "Self guided", role: "Tech aid", points: ["Visiting people's homes to solve their tech problems", "Mounting computers and connecting smart home (IoT) devices"] },
];

const learning = [
  { place: "University of Lisbon", role: "Olympiads in AI", text: "Bronze in AI machine learning and 1st place in theory." },
  { place: "University of Faro (Penha)", role: "n8n learning experience", text: "Learned with 30+ programmers about the fundamentals and use cases of n8n automation." },
  { place: "Loulé Mar Shopping", role: "Team programming meetup", text: "Weekday meetups with working programmers, exploring languages like Typst and Lisp." },
];

function getAge(birthDate: Date) {
  const today = new Date();
  const birthdayHasPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());
  return today.getFullYear() - birthDate.getFullYear() - Number(!birthdayHasPassed);
}

function Tile({ className = "", label, animationIndex, children }: { className?: string; label: string; animationIndex: number; children: ReactNode }) {
  const delay = `${(animationIndex % 12) * 60}ms`;
  return (
    <section style={{ animationDelay: delay }} className={`panel tile relative min-w-0 overflow-hidden rounded-3xl p-6 ${className}`}>
      <h2 className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
        <span className="sphere size-3 shrink-0" />
        {label}
      </h2>
      {children}
    </section>
  );
}

function Index() {
  useEffect(() => {
    void installChromeSprite();
  }, []);
  return (
    <main className="mx-auto max-w-7xl p-4 md:p-8">
      <div className="mb-4 flex items-center justify-between px-2">
        <span className="font-display text-sm tracking-[0.3em]">B·K / DASHBOARD</span>
        <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="live-dot size-2.5" /> Open to opportunities
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        <Tile label="Profile" animationIndex={0} className="md:col-span-4 md:row-span-2">
          <div className="flex flex-col items-center gap-8 sm:flex-row">
            <ChromeBall photoUrl={portraitUrl} />
            <div className="min-w-0 text-center sm:text-left">
              <h1 className="chrome-text font-display text-4xl leading-tight md:text-6xl">Benjamin<br />Keter</h1>
              <p className="mt-3 text-sm uppercase tracking-[0.3em] text-muted-foreground">Developer · Pianist · Writer</p>
              <p className="mt-2 text-sm text-muted-foreground">{getAge(new Date(2008, 11, 2))} years old · Born 2 December 2008</p>
              <p className="mt-4 max-w-md text-muted-foreground">Programming student, pianist, and active live musician, building user-focused projects that bring technology, music, and healthcare together.</p>
            </div>
          </div>
        </Tile>

        <Tile label="Location" animationIndex={1} className="md:col-span-2">
          <p className="font-display text-2xl">Tavira</p>
          <p className="text-muted-foreground">Pegada, Portugal</p>
        </Tile>

        <Tile label="Contact" animationIndex={2} className="md:col-span-2">
          <a href="mailto:benketer94@gmail.com" className="block truncate font-medium hover:underline">benketer94@gmail.com</a>
          <a href="tel:+351939044330" className="mt-1 block font-medium hover:underline">+351 939 044 330</a>
        </Tile>

        <Tile label="About me" animationIndex={3} className="md:col-span-3">
          <p className="leading-relaxed">I combine programming with my background as a pianist and active musician. I perform at concerts and play my own music live, and I’m interested in creating thoughtful technology that helps people connect and solve real-world problems.</p>
        </Tile>

        <Tile label="Live music" animationIndex={4} className="md:col-span-3">
          <p className="font-display text-lg">Active musician</p>
          <p className="mt-2 leading-relaxed text-muted-foreground">I perform at concerts and bring my own music to life on stage. Performing live is an important part of how I express myself as a musician and songwriter.</p>
        </Tile>

        <Tile label="Achievement" animationIndex={5} className="md:col-span-2">
          <div className="flex items-center gap-5">
            <div className="sphere grid size-20 shrink-0 place-items-center font-display text-xl text-foreground">1st</div>
            <div className="min-w-0">
              <p className="font-display text-lg">Olympiads in AI</p>
              <p className="text-muted-foreground">University of Lisbon — Bronze in machine learning, 1st place in theory.</p>
            </div>
          </div>
        </Tile>

        <Tile label="Future projects" animationIndex={6} className="md:col-span-4">
          <p className="mb-4 max-w-3xl leading-relaxed text-muted-foreground">I’m working on several ideas for future projects that combine technology with areas I care about. These projects are evolving, and their exact features are still being explored.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl bg-background/40 p-4">
              <h3 className="font-display text-lg">Musician connection app</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">An app to help people connect with other musicians, find collaborators, and form bands. The idea grows from my experience as a pianist and interest in supporting the music community.</p>
            </article>
            <article className="rounded-2xl bg-background/40 p-4">
              <h3 className="font-display text-lg">Medical chat system</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">A chat-based medical project I’m also working on. Its scope and features are still developing, so I’ll share more as the idea takes shape.</p>
            </article>
          </div>
        </Tile>

        <Tile label="Tech stack" animationIndex={7} className="md:col-span-4">
          <TechStack items={skills} />
        </Tile>

        <Tile label="Languages" animationIndex={8} className="md:col-span-2">
          {[["English", "Native", "100%"], ["Portuguese", "B1", "55%"]].map(([n, l, w]) => (
            <div key={n} className="mb-4 last:mb-0">
              <div className="flex justify-between text-sm"><span className="font-medium">{n}</span><span className="text-muted-foreground">{l}</span></div>
              <div className="mt-2 h-2.5 rounded-full bg-secondary"><div className="h-full rounded-full bg-linear-to-b from-chrome-mid to-chrome-lo" style={{ width: w }} /></div>
            </div>
          ))}
        </Tile>

        <Tile label="Work experience" animationIndex={9} className="md:col-span-2">
          {experience.map((e) => (
            <div key={e.role}>
              <p className="font-display text-lg">{e.role}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{e.place}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {e.points.map((p) => <li key={p} className="flex gap-2"><span className="sphere mt-1.5 size-2 shrink-0" />{p}</li>)}
              </ul>
            </div>
          ))}
        </Tile>

        <Tile label="Learning" animationIndex={10} className="md:col-span-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {learning.slice(1).map((l) => (
              <div key={l.role} className="rounded-2xl bg-background/40 p-4">
                <p className="font-medium">{l.role}</p>
                <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{l.place}</p>
                <p className="mt-2 text-sm text-muted-foreground">{l.text}</p>
              </div>
            ))}
          </div>
        </Tile>

        <Tile label="Education" animationIndex={11} className="md:col-span-2">
          <ul className="space-y-3">
            <li><p className="font-medium">Escola Secundária Tomás Cabreira</p><p className="text-sm text-muted-foreground">2025 – present</p></li>
            <li><p className="font-medium">Mimo — Certified in HTML, JS & CSS</p><p className="text-sm text-muted-foreground">2022 – 2024</p></li>
          </ul>
        </Tile>

        <Tile label="Beyond code" animationIndex={12} className="md:col-span-4">
          <BeyondCode />
        </Tile>
      </div>

      <footer className="py-8 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Benjamin Keter</footer>
      <ProfileChat />
    </main>
  );
}
