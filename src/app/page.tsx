import Link from "next/link";
import { ArrowRight, ChevronRight, Lock, Sparkles } from "lucide-react";
import { AcademicDashboardMock } from "@/components/landing/AcademicDashboardMock";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { SectionHeading } from "@/components/landing/SectionHeading";
import {
  featuredLesson,
  footerColumns,
  heroStats,
  journeySteps,
  mentorMetrics,
  roadmapNews,
  rubricCards,
  scorePanel,
  studentStories,
  trackPrograms
} from "@/data/landingMock";

export default function LandingPage() {
  return (
    <div className="bg-background text-text">
      <LandingHeader />

      <section id="about" className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(circle_at_80%_10%,rgba(200,164,93,0.22),transparent_32%),linear-gradient(135deg,#F8F5EF_0%,#FFFFFF_48%,#F3E9DD_100%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-28">
          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm">
              <Sparkles size={16} className="text-accentGold" />
              VCoder Academic Prototype
            </div>
            <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight text-text sm:text-6xl lg:text-7xl">
              Become an AI-Ready Developer
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-9 text-muted">
              Lộ trình học thực chiến giúp junior developer biết cách dùng AI để phân tích, thiết kế, xây dựng và đánh giá sản phẩm phần mềm.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/tracks/a1" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primaryDark">
                Khám phá Track A1
                <ArrowRight size={18} />
              </Link>
              <Link href="/tracks/a1/learn" className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-white px-6 py-4 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white">
                Xem Demo Learning Flow
                <ChevronRight size={18} />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {heroStats.map((stat) => (
                <div key={stat} className="rounded-3xl border border-primary/10 bg-white/80 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="h-1.5 w-10 rounded-full bg-accentGold" />
                  <div className="mt-4 text-sm font-semibold leading-5 text-text">{stat}</div>
                </div>
              ))}
            </div>
          </div>
          <AcademicDashboardMock />
        </div>
      </section>

      <section id="tracks" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Track Programs"
          title="Chương trình học"
          description="Một hệ chương trình được thiết kế theo năng lực: mỗi track có lesson, lab, gate, capstone và rubric đánh giá riêng."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {trackPrograms.map((track) => {
            const Icon = track.icon;
            return (
              <article
                key={track.id}
                className={`group rounded-[1.75rem] border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  track.highlight ? "border-primary bg-primary text-white shadow-xl shadow-primary/20" : "border-border bg-white text-text shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`grid h-12 w-12 place-items-center rounded-2xl ${track.highlight ? "bg-white/10 text-accentGold" : "bg-background text-primary"}`}>
                    <Icon size={22} />
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${track.highlight ? "bg-accentGold text-primaryDark" : "bg-background text-muted"}`}>
                    {track.status}
                  </span>
                </div>
                <div className="mt-7 text-sm font-semibold uppercase tracking-[0.18em] opacity-75">{track.id}</div>
                <h3 className="mt-2 text-xl font-semibold">{track.title}</h3>
                <p className={`mt-4 text-sm leading-6 ${track.highlight ? "text-white/80" : "text-muted"}`}>{track.description}</p>
                <div className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${track.highlight ? "text-accentGold" : "text-primary"}`}>
                  {track.highlight ? "Open track" : "Locked"}
                  {track.highlight ? <ArrowRight size={16} /> : <Lock size={15} />}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="learning-journey" className="border-y border-primary/10 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Learning Journey"
            title="A1 learning journey"
            description="Learners move through a gated academic workflow where every step produces inspectable evidence."
            align="center"
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-6">
            {journeySteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className="relative rounded-[1.5rem] border border-border bg-background p-5 transition hover:-translate-y-1 hover:border-primary/30 hover:bg-white hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-white">
                      <Icon size={20} />
                    </div>
                    <div className="text-sm font-semibold text-accentGold">0{index + 1}</div>
                  </div>
                  <h3 className="mt-5 font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="labs" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeading eyebrow={featuredLesson.eyebrow} title={featuredLesson.title} description="A preview of the type of lesson experience learners see inside the A1 track." />
          <div className="mt-8 rounded-[1.75rem] border border-primary/10 bg-white p-6 shadow-lg shadow-primary/5">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Estimated time</div>
            <div className="mt-2 text-3xl font-semibold text-text">{featuredLesson.estimatedTime}</div>
            <p className="mt-5 text-sm leading-6 text-muted">{featuredLesson.submission}</p>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <InfoList title="Learning objectives" items={featuredLesson.objectives} />
          <InfoList title="Activities" items={featuredLesson.activities} />
        </div>
      </section>

      <section id="ai-judge" className="bg-primaryDark py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-accentGold">AI Judge</div>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight">Rubric-based assessment with evidence.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              The judge evaluates submissions against C1-C5 criteria and returns evidence. VCoder computes learning status from rubric rules, keeping assessment explainable for mentors.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {rubricCards.map((card) => (
                <article key={card.id} className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
                  <div className="text-sm font-semibold text-accentGold">{card.id}</div>
                  <h3 className="mt-2 font-semibold">{card.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/70">{card.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-white p-6 text-text shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-muted">Sample score panel</div>
                <div className="mt-1 text-2xl font-semibold">Capstone Review</div>
              </div>
              <div className="rounded-full bg-background px-4 py-2 text-sm font-semibold text-primary">84%</div>
            </div>
            <div className="mt-7 grid gap-4">
              {scorePanel.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{item.label}</span>
                    <span className="text-primary">{item.score}</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-background">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${item.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-7 rounded-3xl border border-border bg-background p-4 text-sm leading-6 text-muted">
              Evidence quote: learner defined scope, acceptance criteria and rationale before asking AI to generate code.
            </div>
          </div>
        </div>
      </section>

      <section id="dashboard" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Mentor view"
          title="Academic oversight for AI-assisted learning"
          description="Mentors can inspect cohort movement, capstone quality and judge consistency without needing backend data in this prototype."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {mentorMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <article key={metric.label} className="rounded-[1.5rem] border border-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <Icon className="text-primary" size={22} />
                <div className="mt-6 text-3xl font-semibold text-text">{metric.value}</div>
                <div className="mt-2 text-sm leading-6 text-muted">{metric.label}</div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-primary/10 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Student outcomes" title="Professional growth stories" description="Realistic sample outcomes for stakeholder presentation, written in an academic and professional tone." align="center" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {studentStories.map((story) => (
              <article key={story.name} className="rounded-[1.75rem] border border-border bg-background p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg">
                <p className="text-lg leading-8 text-text">“{story.quote}”</p>
                <div className="mt-8 border-t border-border pt-5">
                  <div className="font-semibold">{story.name}</div>
                  <div className="mt-1 text-sm text-muted">{story.role}</div>
                  <div className="mt-4 rounded-full bg-white px-4 py-2 text-xs font-semibold text-primary">{story.result}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="roadmap" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading eyebrow="News & Roadmap" title="Building the AI-ready learning engine" description="A staged roadmap keeps the academic prototype focused while making future tracks visible." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {roadmapNews.map((item) => (
            <article key={item.title} className="rounded-[1.5rem] border border-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
              <span className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">{item.tag}</span>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="bg-primaryDark text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
            <div>
              <div className="text-3xl font-semibold">VCoder</div>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
                A premium academic prototype for training junior developers to use AI with direction, evidence and product responsibility.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <div className="font-semibold text-accentGold">{column.title}</div>
                  <div className="mt-4 grid gap-3 text-sm text-white/70">
                    {column.links.map((link) => (
                      <span key={link}>{link}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/55">VCoder prototype · Academic AI-readiness learning system · Mock content for stakeholder demo.</div>
        </div>
      </footer>
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold">{title}</h3>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <div key={item} className="flex gap-3 rounded-2xl bg-background p-4 text-sm leading-6 text-muted">
            <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accentGold" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
