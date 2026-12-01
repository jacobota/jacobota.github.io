import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Page, SectionHeading, Stagger, StaggerItem } from "../components/Motion";
import Gallery from "../components/Gallery";
import SkillChip from "../components/SkillChip";
import StatusBadge, { PulseDot } from "../components/StatusBadge";
import Screenshot from "../components/Screenshot";
import { projects } from "../data/projects";

// Shown in the "On The Side" section, in the same order as the Projects data.
const sideProjects = projects.filter((p) => p.title === "Park Factor" || p.title === "Trucha Fly Fishing");

// Hero entrance: each piece rises into place a beat after the one before it.
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay },
  }),
};
// The entrance plays once per visit: coming back to Home shows the hero already in place. (This lives in
// memory, so reloading the page plays it again.)
let heroPlayed = false;

const skills = [
  "Drupal",
  "React",
  "React Native",
  "TypeScript",
  "JavaScript",
  "Java",
  "C#",
  "Python",
  "SQL",
  "Tailwind CSS",
  "AWS",
  "Git/GitHub",
  "Claude Code",
];

const education = [
  {
    degree: "M.S. Software Engineering",
    school: "Arizona State University",
    date: "July 2025",
    note: "Capstone: a demo mobile app of Park Factor, a baseball analytics app.",
  },
  {
    degree: "B.S. Computer Science",
    school: "University of Puget Sound",
    date: "May 2022",
    note: "Dean’s List (Fall 2020, Fall 2021, Spring 2022).",
  },
];

export default function Home() {
  const [seen] = useState(() => heroPlayed);
  useEffect(() => {
    heroPlayed = true;
  }, []);
  const enter = (delay: number) => ({
    variants: rise,
    custom: delay,
    initial: seen ? (false as const) : "hidden",
    animate: "show",
  });

  return (
    <Page>
      <section className="container-page grid items-center gap-10 pb-6 pt-10 sm:pt-14 md:grid-cols-[1.45fr_1fr] md:gap-12 lg:pb-14 lg:pt-16">
        <div>
          <motion.h1
            {...enter(0.05)}
            className="font-display text-[clamp(3.6rem,17vw,5.5rem)] font-extrabold leading-[0.92] tracking-[-0.038em] md:text-[clamp(4rem,8.6vw,7.25rem)]"
          >
            Hi, I’m
            <span className="block whitespace-nowrap">Jacob Ota.</span>
          </motion.h1>
          <motion.p {...enter(0.15)} className="mt-6 flex items-center gap-3 font-display text-xl font-bold tracking-tight sm:text-2xl">
            <span aria-hidden className="h-1.5 w-10 rounded-full bg-teal" />
            Software Engineer, MS
          </motion.p>
          <motion.p {...enter(0.22)} className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Remote software engineer at College Board, working in Drupal and an atomic UI design system. On the side, I
            do contract work building sites for small businesses, and with a team of three I’m designing Park
            Factor, a mobile app that turns baseball’s data into something anyone can explore.
          </motion.p>
          <motion.div {...enter(0.3)} className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <Link to="/contact" className="btn btn-primary col-span-2">Get in touch</Link>
            <Link to="/projects" className="btn btn-glass">View projects</Link>
            <Link to="/resume" className="btn btn-glass">Resume</Link>
          </motion.div>
        </div>

        <motion.div {...enter(0.2)} className="mx-auto w-full max-w-[17rem] sm:max-w-[20rem] md:max-w-[24rem]">
          <div className="glass rounded-[2.25rem] p-3">
            <img
              src="/images/home_image.webp"
              alt="Portrait of Jacob Ota smiling in a maroon polo"
              style={{ objectPosition: "50% 45%" }}
              className="aspect-square w-full rounded-[1.6rem] object-cover md:aspect-[4/5]"
            />
            <p className="py-3 text-center font-display text-xl font-bold tracking-tight">Welcome to my site</p>
          </div>
        </motion.div>
      </section>

      <Stagger as="section" className="container-page py-14 sm:py-20">
        <StaggerItem>
          <SectionHeading title="My background" />
        </StaggerItem>
        <div className="grid gap-6 text-base leading-relaxed sm:text-lg max-lg:max-w-[36rem] lg:grid-cols-3 lg:gap-8">
          <StaggerItem>
            <p>
              I’m a software engineer with a B.S. in Computer Science from the University of Puget Sound and an
              M.S. in Software Engineering from Arizona State University, which I completed in July 2025. Since
              May 2024 I’ve worked remotely at College Board in Drupal and our atomic UI design system. I love
              work that sits where careful engineering meets real people: building modules and interfaces that
              students and educators actually use, and making sure they hold up through thorough QA.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p>
              Outside of work I build for the clients and ideas I care about. I’ve built Drupal sites that let
              business owners manage their own content and take bookings from visitors, and I’m the software
              engineer on a team of three building Park Factor, a baseball analytics app that grew out of a
              master’s capstone. Our goal is to bridge the gap between people and data, because the way data is
              delivered matters.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p>
              Before engineering full time I was a collegiate baseball player and a resident assistant at Puget
              Sound. Balancing a student-athlete schedule with responsibilities to the residents on my floor taught
              me time management, teamwork, and how to lead and stay steady under pressure. Those experiences are a
              big part of what sets me apart, and I bring that same resilience and care for the people around me to
              every team I work on.
            </p>
          </StaggerItem>
        </div>
      </Stagger>

      <Stagger as="section" className="container-page py-14 sm:py-20">
        <StaggerItem>
          <SectionHeading title="Engineer 1 at College Board" />
        </StaggerItem>
        <StaggerItem>
          <div className="glass grid gap-6 rounded-[2.25rem] p-6 sm:p-9 lg:grid-cols-2 lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal px-3 py-1 text-xs font-semibold">
                  <PulseDot />
                  Current role
                </span>
                <span className="text-sm font-medium text-muted">May 2024 – Present · Remote</span>
              </div>
              <p className="mt-4 max-w-[32rem] text-sm leading-relaxed sm:text-base">
              I came to College Board through Revature, starting in January 2024 with an intensive training program
              in AWS services, React, and JavaScript, the tools College Board uses. Along the way I worked on a team
              to build Cookbooked, a full-stack recipe app on AWS. I was contracted to College Board in May 2024 for
              real-world experience, and was hired directly when the contract ended.
            </p>
            </div>
            <ul className="bullets max-w-[34rem]">
              <li>
                Develop custom Drupal modules, for example a widget that lets users connect with an AI assistant or
                a live agent
              </li>
              <li>
                Help develop and QA our atomic UI design system, working to improve the College Board design system
                for the teams that build on it
              </li>
              <li>
                Built the frontend of the student login page that connects students to their school account,
                integrated with a service built by another team
              </li>
              <li>
                Work with AWS services such as EC2 instances and Canaries to host applications and monitor their
                health
              </li>
            </ul>
          </div>
        </StaggerItem>
      </Stagger>

      <Stagger as="section" className="container-page py-14 sm:py-20">
        <StaggerItem>
          <SectionHeading title="Side projects" />
        </StaggerItem>
        <div className="grid gap-5 lg:grid-cols-2">
          {sideProjects.map((p) => (
            <StaggerItem key={p.title} className="h-full">
              <div className="glass flex h-full flex-col rounded-[2rem] p-5 sm:p-7">
                <div className="mb-5 flex aspect-[1352/644] items-center justify-center">
                  {p.imageKind === "logo" ? (
                    <span className="flex h-full w-full items-center justify-center rounded-2xl bg-ink/10">
                      <img src={p.image} alt={`${p.title} logo`} loading="lazy" className="h-auto w-[30%] max-w-[9rem] rounded-[22%] shadow-lg shadow-ink/20" />
                    </span>
                  ) : (
                    <Screenshot src={p.image!} alt={`${p.title} screenshot`} />
                  )}
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{p.title}</h3>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <StatusBadge tone={p.statusTone} status={p.status} />
                  <span className="text-sm font-medium text-muted">
                    {p.kind}
                    {p.date ? ` · ${p.date}` : ""}
                  </span>
                </div>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted sm:text-base">{p.summary}</p>
                <ul className="bullets mt-5">
                  {p.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </div>
        <StaggerItem className="mt-7">
          <Link to="/projects" className="btn btn-glass">See all projects</Link>
        </StaggerItem>
      </Stagger>

      <Stagger as="section" className="container-page py-14 sm:py-20" step={0.08}>
        <StaggerItem>
          <SectionHeading title="Tools I work with" />
        </StaggerItem>
        {/* the chips cascade one by one */}
        <ul className="flex max-w-4xl flex-wrap gap-3">
          {skills.map((s) => (
            <SkillChip key={s} name={s} />
          ))}
        </ul>
      </Stagger>

      <Stagger as="section" className="container-page py-14 sm:py-20">
        <StaggerItem>
          <SectionHeading title="Where I studied" />
        </StaggerItem>
        <div className="grid gap-5 sm:grid-cols-2">
          {education.map((e) => (
            <StaggerItem key={e.degree} className="h-full">
              <div className="glass h-full rounded-[2rem] p-6 sm:p-8">
                <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{e.degree}</h3>
                <p className="mt-2 text-sm font-medium text-muted">
                  {e.school} · {e.date}
                </p>
                <p className="mt-3 text-sm leading-relaxed sm:text-base">{e.note}</p>
              </div>
            </StaggerItem>
          ))}
        </div>
      </Stagger>

      <Stagger as="section" className="container-page py-14 sm:py-20">
        <StaggerItem>
          <SectionHeading title="A little more about me" />
        </StaggerItem>
        <Gallery />
      </Stagger>
    </Page>
  );
}
