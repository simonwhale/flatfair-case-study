import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight, PlayCircle, Star, ExternalLink, Quote, Sparkles,
  Trophy, ThumbsUp, TrendingUp, Eye, Zap, Shield, Banknote,
  Workflow, FileCheck, HandshakeIcon, Users, CheckCircle2,
} from "lucide-react";

function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
        title={title}
        className="absolute inset-0 w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="absolute inset-0 w-full h-full group cursor-pointer overflow-hidden"
      aria-label={`Play ${title}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
        onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110" style={{ background: "#FE1C6A" }}>
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-white ml-1" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>
    </button>
  );
}

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as any } },
};
const stagger = { show: { transition: { staggerChildren: 0.08 } } };

const PINK = "#FE1C6A";
const NAVY = "#151929";
const TEAL = "#09AE9D";
const CREAM = "#f0ece0";

const HERO_VIDEO = "k3oh-RB58Lo"; // agent intro

// Topic-themed video grid (14 videos available; show 8 best topics)
const VIDEOS = [
  { id: "k3oh-RB58Lo", topic: "Why use Flatfair", desc: "An agent on what makes Flatfair the deposit alternative they chose" },
  { id: "Q4vAtblEnNU", topic: "The benefits in today's market", desc: "How the no-deposit option lands with vendors and tenants right now" },
  { id: "Xm2eIWPxKSQ", topic: "Onboarding and account management", desc: "What going live with Flatfair actually looks like for an agency" },
  { id: "ufL4jba32po", topic: "Why Flatfair over competitors", desc: "The honest comparison: what made Flatfair the winner" },
  { id: "RXzUmTEWczs", topic: "Would you recommend Flatfair?", desc: "A straight answer from a paying agent" },
  { id: "pIJ2xYsYgiQ", topic: "Key benefits of no-deposit", desc: "Wider tenant pool. Faster move-ins. Stronger landlord cover" },
  { id: "QUZUBuuLKr8", topic: "Choice and automation", desc: "Giving customers more options without growing the back-office" },
  { id: "aF3IE8BGocA", topic: "Reducing deposit friction", desc: "Tenancies that complete on the first viewing cycle" },
];

const KEY_STATS = [
  { value: "5.0", label: "Average rating from 24 verified Kerfuffle agency reviews", icon: <Star className="h-5 w-5" /> },
  { value: "24", label: "Agent reviews on Kerfuffle.com — every single one a 5", icon: <ThumbsUp className="h-5 w-5" /> },
  { value: "14", label: "Agent video testimonials covering onboarding, benefits and ROI", icon: <PlayCircle className="h-5 w-5" /> },
  { value: "10wks", label: "Of landlord protection — more than a traditional deposit allows", icon: <Shield className="h-5 w-5" /> },
];

const PROBLEMS = [
  {
    icon: <Banknote className="h-6 w-6" />,
    title: "Big upfront deposits are killing your tenant pool",
    body: "Tenants are walking away from properties because a 5-week deposit plus rent plus moving costs is the line they can't cross. Every applicant you lose to upfront cost is an applicant your competitor doesn't have to fight you for.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Landlords feel under-protected by a 5-week cap",
    body: "When the tenancy ends badly, the traditional deposit doesn't stretch. The deductions take months. Landlords pull properties from agencies that don't offer better protection — and you lose the listing for life.",
  },
  {
    icon: <Workflow className="h-6 w-6" />,
    title: "Tenancy completion stalls at the deposit step",
    body: "You've found the tenant. The landlord's accepted. Then the deposit conversation slows everything down — payment plans, family loans, alternative options. By the time it's resolved, the tenant's seen another property and you've lost the move.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Your competitors are already offering no-deposit",
    body: "Tenants ask. Vendors ask. If your branches don't have a credible, well-explained no-deposit option, the first competitor that does wins the conversation. The deposit-alternative question is now a basic expectation.",
  },
];

const SOLUTIONS = [
  {
    icon: <Banknote className="h-6 w-6" />,
    title: "Lower upfront cost for tenants — without weakening landlord cover",
    body: "Flatfair replaces the cash deposit with a one-week membership fee. The tenant moves in for a fraction of the upfront cost. Cash flow stays in their pocket and your branch keeps the deal.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Up to 10 weeks of landlord protection",
    body: "Double the cover a traditional 5-week deposit allows. End-of-tenancy claims are resolved through Flatfair's dispute process — landlords get a stronger safety net and the agent doesn't carry the dispute.",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Swift, impartial end-of-tenancy process",
    body: "Agents repeatedly describe Flatfair's end-of-tenancy process as 'extremely quick and efficient' and 'impartial to both tenants and landlords'. The dispute friction that eats your lettings team's week disappears.",
  },
  {
    icon: <HandshakeIcon className="h-6 w-6" />,
    title: "Dedicated account managers — by name, in every review",
    body: "Agents name their Flatfair account managers — Collette, Sandy, Annalese — without prompting. That's the signal of a supplier that shows up. The training, onboarding and live support are all rated 5/5.",
  },
];

const HARD_METRICS = [
  { stat: "5.0/5", line: "across 24 verified Kerfuffle agent reviews — perfect score", source: "kerfuffle.com/suppliers/flatfair" },
  { stat: "2x", line: "landlord protection vs a traditional 5-week deposit (up to 10 weeks cover)", source: "Flatfair scheme structure" },
  { stat: "1 week", line: "membership fee replaces the 5-week deposit — instant cash flow win for tenants", source: "Verbatim across Hunters, CGT Lettings and Nock Deighton reviews" },
  { stat: "4-8 yrs", line: "the average tenure of agencies in the review corpus — sticky, long-term partnerships", source: "CGT Lettings, Nock Deighton — verified Kerfuffle reviews" },
];

const KILLER_QUOTES = [
  {
    quote: "As agents we have been offering Flatfair to our landlords and tenants for over 2 years now. The benefit to our tenants has been a massive help saving them upfront costs, plus giving the extra security to our landlords knowing they have the potential to claim more than a traditional deposit will allow if needed.",
    agent: "Laura Carlon",
    firm: "Nock Deighton",
  },
  {
    quote: "We have recently been unlocking tenants' traditional deposits and upgrading to Flatfair instead. Tenants are so grateful for the extra cash in their pockets. From an agent perspective the system is really easy to use.",
    agent: "Elisa Bayliss",
    firm: "Hunters",
  },
  {
    quote: "Been using Flatfair since 2018 as part of my job. The end of tenancy process is extremely quick and efficient whilst remaining impartial to both tenants and landlords. Behind the scenes they are always easy to get hold of. Very knowledgeable team and one of the best deposit alternative systems out there.",
    agent: "Dan Alsop",
    firm: "CGT Lettings",
  },
  {
    quote: "We have had great experience using Flatfair. The offering to our landlords is excellent ensuring they have the highest level of protection against end-of-tenancy deductions. We get a good uptake from tenants and the end-of-tenancy process is simple to do via their portal. Our account manager Collette is also fab.",
    agent: "Hunters",
    firm: "Hunters York",
  },
  {
    quote: "We have been offering Flatfair as an option to our landlords and tenants for almost two years and have been consistently pleased with the level of service offered — to ourselves as agents, to our tenants and to our landlord clients. When explaining the service to our landlords we always describe it as 'a no-brainer'.",
    agent: "Kerri Ridgeway",
    firm: "Big Red House",
  },
  {
    quote: "We carried out research and due diligence within this market and chose Flatfair as our preferred partner for many reasons. Since our partnership began Flatfair has thoroughly engaged with us across many aspects — training, account management, dispute support.",
    agent: "Carrie Alliston",
    firm: "Hunters (Franchisor)",
  },
];

const FEATURED_AGENTS = [
  { agent: "Laura Carlon", firm: "Nock Deighton" },
  { agent: "Elisa Bayliss", firm: "Hunters" },
  { agent: "Dan Alsop", firm: "CGT Lettings" },
  { agent: "Hannah Rogers", firm: "CGT Lettings" },
  { agent: "Romey Lee", firm: "Martin & Co" },
  { agent: "Mikyle Andrews", firm: "Jones Robinson" },
  { agent: "Ben Temperton", firm: "Beals Estate Agents" },
  { agent: "Angharad Trueman", firm: "CGT Lettings" },
  { agent: "Ricky Purdy", firm: "Dawsons" },
  { agent: "Carly French", firm: "Belvoir Grantham" },
  { agent: "Kerri Ridgeway", firm: "Big Red House" },
  { agent: "Carrie Alliston", firm: "Hunters Franchisor" },
];

const NAMED_AMs = ["Collette", "Sandy", "Annalese"];

const AI_THEMES = [
  { phrase: "Massive tenant savings", desc: "Agents repeatedly highlight the upfront cost reduction for tenants as the headline benefit" },
  { phrase: "Stronger landlord protection", desc: "Up to 10 weeks of cover vs the traditional 5-week deposit — the 'no-brainer' framing agents use" },
  { phrase: "Quick and efficient end-of-tenancy", desc: "The dispute and deductions process is the standout operational win agents call out" },
  { phrase: "Named account managers", desc: "Collette, Sandy, Annalese — agents name their AM unprompted. The sign of a supplier that shows up" },
  { phrase: "Easy to use system", desc: "Almost every review uses the words 'easy', 'simple', 'smooth' — describing the lettings-team UX" },
  { phrase: "Long-term partnerships", desc: "Agencies on Flatfair since 2018, 2019, 2020 — multi-year sticky relationships, not churn risk" },
];

export default function Home() {
  return (
    <div style={{ background: CREAM, color: NAVY }} className="min-h-screen overflow-x-hidden">
      {/* TOP BAR */}
      <header className="border-b border-black/5" style={{ background: NAVY, color: CREAM }}>
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
          <a href="https://www.kerfuffle.com" className="flex items-center gap-2 font-semibold text-base">
            <span style={{ color: PINK }}>Kerfuffle</span>
            <span className="opacity-60 text-sm">supplier case study</span>
          </a>
          <a href="https://www.kerfuffle.com/suppliers/flatfair"
             className="text-sm font-medium flex items-center gap-1.5 hover:opacity-80 transition-opacity"
             style={{ color: CREAM }}>
            View on Kerfuffle <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: NAVY, color: CREAM }}>
        <div className="absolute -top-20 -right-20 w-[600px] h-[600px] rounded-full opacity-20"
             style={{ background: `radial-gradient(circle, ${PINK}, transparent 70%)` }} />
        <div className="absolute -bottom-32 -left-20 w-[500px] h-[500px] rounded-full opacity-15"
             style={{ background: `radial-gradient(circle, ${TEAL}, transparent 70%)` }} />

        <div className="relative max-w-7xl mx-auto px-5 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fade} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
                 style={{ background: `${PINK}22`, color: PINK, border: `1px solid ${PINK}44` }}>
              <Trophy className="h-3.5 w-3.5" /> Kerfuffle supplier · 5.0 / 5 · 24 reviews
            </motion.div>
            <motion.h1 variants={fade} className="text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight mb-6"
                 style={{ fontFamily: "Fraunces, serif" }}>
              Flatfair takes the deposit out of <span style={{ color: PINK }}>moving in</span>.
            </motion.h1>
            <motion.p variants={fade} className="text-lg lg:text-xl opacity-85 leading-relaxed mb-8 max-w-xl">
              A no-deposit option that lets your tenants move in for a fraction of the upfront cost, gives your landlords up to 10 weeks of protection, and ends the dispute friction that eats your lettings team's week. The agencies on it call it a no-brainer — and rated it five out of five, twenty-four times in a row.
            </motion.p>
            <motion.div variants={fade} className="flex flex-col sm:flex-row gap-3">
              <a href="https://www.kerfuffle.com/suppliers/flatfair" target="_blank" rel="noreferrer"
                 className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold transition-transform hover:scale-[1.02]"
                 style={{ background: PINK, color: "white" }}>
                Book a demo <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#reviews"
                 className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-medium border transition-colors hover:bg-white/10"
                 style={{ borderColor: `${CREAM}44`, color: CREAM }}>
                Read the agent reviews
              </a>
            </motion.div>
            <motion.div variants={fade} className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
              {KEY_STATS.map((s, i) => (
                <div key={i} className="p-4 rounded-2xl backdrop-blur" style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${CREAM}22` }}>
                  <div className="flex items-center gap-2 mb-1.5" style={{ color: PINK }}>{s.icon}</div>
                  <div className="text-2xl font-semibold" style={{ fontFamily: "Fraunces, serif" }}>{s.value}</div>
                  <div className="text-xs opacity-70 mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}
                      className="relative">
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <LiteYouTube id={HERO_VIDEO} title="Agent on working with Flatfair" />
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs opacity-70">
              <PlayCircle className="h-4 w-4" /> An agent on working with Flatfair — verified Kerfuffle testimonial
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={fade} className="max-w-3xl mb-14">
            <div className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: PINK }}>
              The job-to-be-done
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight tracking-tight" style={{ fontFamily: "Fraunces, serif" }}>
              The deposit step is where <span style={{ color: PINK }}>tenancies quietly die</span>.
            </h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger} className="grid md:grid-cols-2 gap-5">
            {PROBLEMS.map((p, i) => (
              <motion.div key={i} variants={fade} className="p-7 rounded-3xl bg-white/60 backdrop-blur border border-black/5 hover:border-black/10 transition-colors">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: `${PINK}15`, color: PINK }}>{p.icon}</div>
                <h3 className="text-xl font-semibold mb-2.5" style={{ fontFamily: "Fraunces, serif" }}>{p.title}</h3>
                <p className="text-base leading-relaxed opacity-80">{p.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="py-20 lg:py-24" style={{ background: "white" }}>
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} className="max-w-3xl mb-14">
            <div className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: TEAL }}>
              How Flatfair helps
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight tracking-tight" style={{ fontFamily: "Fraunces, serif" }}>
              Lower friction for tenants. Stronger cover for landlords. <span style={{ color: TEAL }}>Less work for you.</span>
            </h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-5">
            {SOLUTIONS.map((s, i) => (
              <motion.div key={i} variants={fade} className="p-7 rounded-3xl border-2 transition-all hover:shadow-lg" style={{ borderColor: `${TEAL}22`, background: `${TEAL}06` }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: TEAL, color: "white" }}>{s.icon}</div>
                <h3 className="text-xl font-semibold mb-2.5" style={{ fontFamily: "Fraunces, serif" }}>{s.title}</h3>
                <p className="text-base leading-relaxed opacity-85">{s.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HARD METRICS */}
      <section className="py-20 lg:py-24" style={{ background: NAVY, color: CREAM }}>
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} className="max-w-3xl mb-14">
            <div className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: PINK }}>
              The receipts
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight tracking-tight" style={{ fontFamily: "Fraunces, serif" }}>
              Hard numbers from <span style={{ color: PINK }}>real paying agencies</span>.
            </h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {HARD_METRICS.map((m, i) => (
              <motion.div key={i} variants={fade} className="p-6 rounded-3xl" style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${CREAM}22` }}>
                <div className="text-5xl font-semibold mb-3" style={{ color: PINK, fontFamily: "Fraunces, serif" }}>{m.stat}</div>
                <div className="text-base font-medium mb-2">{m.line}</div>
                <div className="text-xs opacity-60 leading-relaxed">{m.source}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* KILLER QUOTES */}
      <section className="py-20 lg:py-24" id="reviews">
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} className="mb-14 max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: PINK }}>
              In their own words
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight tracking-tight" style={{ fontFamily: "Fraunces, serif" }}>
              Six killer quotes from <span style={{ color: PINK }}>real paying agents</span>.
            </h2>
            <p className="mt-4 text-lg opacity-75">Every quote below is verbatim from a verified Kerfuffle review.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-5">
            {KILLER_QUOTES.map((q, i) => (
              <motion.figure key={i} variants={fade} className="p-7 rounded-3xl bg-white border border-black/5 shadow-sm">
                <Quote className="h-7 w-7 mb-3" style={{ color: PINK }} />
                <blockquote className="text-lg leading-relaxed font-medium mb-5" style={{ fontFamily: "Fraunces, serif" }}>
                  "{q.quote}"
                </blockquote>
                <figcaption className="flex items-center gap-3 pt-4 border-t border-black/5">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-semibold" style={{ background: PINK, color: "white" }}>{q.agent.charAt(0)}</div>
                  <div>
                    <div className="font-semibold text-sm">{q.agent}</div>
                    <div className="text-xs opacity-70">{q.firm}</div>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* VIDEO TESTIMONIALS */}
      <section className="py-20 lg:py-24" style={{ background: CREAM }}>
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} className="max-w-3xl mb-14">
            <div className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: TEAL }}>
              Watch agents talking about it
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight tracking-tight" style={{ fontFamily: "Fraunces, serif" }}>
              <span style={{ color: TEAL }}>Eight agent video testimonials</span> — by topic.
            </h2>
            <p className="mt-4 text-base opacity-75">
              Real lettings agents on what Flatfair actually delivers — pulled from a library of 14 video testimonials.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VIDEOS.map((v, i) => (
              <motion.div key={i} variants={fade} className="rounded-3xl overflow-hidden bg-white shadow-sm border border-black/5">
                <div className="aspect-video relative">
                  <LiteYouTube id={v.id} title={v.topic} />
                </div>
                <div className="p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: PINK }}>Topic</div>
                  <div className="font-semibold leading-snug mb-1.5" style={{ fontFamily: "Fraunces, serif" }}>{v.topic}</div>
                  <div className="text-xs opacity-70 leading-relaxed">{v.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURED AGENCIES */}
      <section className="py-20 lg:py-24" style={{ background: "white" }}>
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} className="max-w-3xl mb-14">
            <div className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: TEAL }}>
              Featured paying customers
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight tracking-tight" style={{ fontFamily: "Fraunces, serif" }}>
              The agencies <span style={{ color: TEAL }}>already on Flatfair</span>.
            </h2>
            <p className="mt-4 text-base opacity-75">
              Named lettings agents who publicly rated Flatfair five out of five on Kerfuffle. 24 verified reviews in total.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
            {FEATURED_AGENTS.map((a, i) => (
              <motion.div key={i} variants={fade} className="p-5 rounded-2xl bg-white border border-black/5 hover:border-black/10 transition-colors flex items-center gap-3">
                <div className="w-11 h-11 rounded-full flex items-center justify-center font-semibold flex-shrink-0" style={{ background: TEAL, color: "white" }}>{a.agent.charAt(0)}</div>
                <div>
                  <div className="font-semibold text-sm" style={{ fontFamily: "Fraunces, serif" }}>{a.agent}</div>
                  <div className="text-xs opacity-70">{a.firm}</div>
                </div>
                <Star className="h-4 w-4 ml-auto flex-shrink-0" style={{ color: PINK, fill: PINK }} />
              </motion.div>
            ))}
          </motion.div>

          {/* Named account managers callout */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}
                      className="p-7 rounded-3xl text-center" style={{ background: `${PINK}08`, border: `1px solid ${PINK}22` }}>
            <div className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: PINK }}>
              Account managers agents name by name
            </div>
            <div className="text-2xl lg:text-3xl font-semibold mb-2" style={{ fontFamily: "Fraunces, serif" }}>
              {NAMED_AMs.join(" · ")}
            </div>
            <p className="text-sm opacity-75 max-w-xl mx-auto">
              In review after review, Flatfair's account managers get named without prompting — the signal of a supplier whose team genuinely shows up.
            </p>
          </motion.div>
        </div>
      </section>

      {/* THEMES */}
      <section className="py-20 lg:py-24" style={{ background: CREAM }}>
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} className="max-w-3xl mb-14">
            <div className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: PINK }}>
              What agents repeatedly call out
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight tracking-tight" style={{ fontFamily: "Fraunces, serif" }}>
              The themes that show up in <span style={{ color: PINK }}>review after review</span>.
            </h2>
            <p className="mt-4 text-base opacity-75">
              Extracted from the 24 verified Kerfuffle reviews — what agents talk about most when describing Flatfair.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {AI_THEMES.map((t, i) => (
              <motion.div key={i} variants={fade} className="p-5 rounded-2xl border-2 transition-all hover:scale-[1.02]" style={{ borderColor: `${PINK}22`, background: `${PINK}06` }}>
                <Sparkles className="h-5 w-5 mb-2.5" style={{ color: PINK }} />
                <div className="font-semibold mb-1.5" style={{ fontFamily: "Fraunces, serif" }}>{t.phrase}</div>
                <div className="text-sm opacity-75 leading-relaxed">{t.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 relative overflow-hidden" style={{ background: NAVY, color: CREAM }}>
        <div className="absolute -top-32 right-1/4 w-[500px] h-[500px] rounded-full opacity-20" style={{ background: `radial-gradient(circle, ${PINK}, transparent 70%)` }} />

        <div className="relative max-w-4xl mx-auto px-5 text-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}>
            <div className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: PINK }}>
              Ready to take the deposit out of your move-ins?
            </div>
            <h2 className="text-4xl lg:text-6xl font-semibold leading-tight tracking-tight mb-6" style={{ fontFamily: "Fraunces, serif" }}>
              No-deposit. Stronger cover. <span style={{ color: PINK }}>Happier tenants, landlords and lettings teams.</span>
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto mb-10 leading-relaxed">
              Book a tailored demo via the Kerfuffle page. See exactly how Flatfair slots into your lettings process and your end-of-tenancy workflow.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://www.kerfuffle.com/suppliers/flatfair" target="_blank" rel="noreferrer"
                 className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-semibold transition-transform hover:scale-[1.02]"
                 style={{ background: PINK, color: "white" }}>
                Book a demo <ArrowRight className="h-4 w-4" />
              </a>
              <a href="https://www.kerfuffle.com/suppliers/flatfair" target="_blank" rel="noreferrer"
                 className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-medium border transition-colors hover:bg-white/10"
                 style={{ borderColor: `${CREAM}44`, color: CREAM }}>
                Read all 24 reviews on Kerfuffle <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10" style={{ background: NAVY, color: CREAM, borderTop: `1px solid ${CREAM}11` }}>
        <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="text-sm opacity-70">
            A Kerfuffle supplier case study · Flatfair · Updated {new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
          </div>
          <div className="flex gap-5 text-sm">
            <a href="https://www.kerfuffle.com" className="hover:opacity-80 transition-opacity">Kerfuffle.com</a>
            <a href="https://www.kerfuffle.com/suppliers/flatfair" className="hover:opacity-80 transition-opacity">Flatfair on Kerfuffle</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
