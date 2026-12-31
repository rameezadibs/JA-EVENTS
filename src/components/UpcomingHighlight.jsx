import {
  Calendar,
  MapPin,
  Clock,
  Trophy,
  Phone,
  Share2,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export default function UpcomingHighlight() {
  const posterPath = "/next-gen-next-level.png";
  const registrationUrl = "https://forms.gle/heE1U3VNdXA5b7zn8";

  return (
    <section id="upcoming" className="pt-16 pb-20 md:pt-24 md:pb-28 bg-[#21162F] text-white relative overflow-hidden selection:bg-ja-purple/30 selection:text-white border-y border-white/10">

      {/* Soft Purple Ambient Glows */}
      <div className="absolute -top-32 -right-20 w-[600px] h-[600px] bg-ja-purple/20 rounded-full blur-[170px] pointer-events-none z-0" />
      <div className="absolute top-1/3 -left-32 w-[650px] h-[650px] bg-[#4F327C]/30 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute -bottom-32 right-1/4 w-[500px] h-[500px] bg-ja-purple/15 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Top Banner Ribbon */}
      <div className="w-full bg-ja-purple/20 border-b border-white/10 py-2.5 px-4 text-center">
        <div className="flex items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold tracking-wider text-white">
          <span>JA EVENTS PRESENTS • NEXT GEN. NEXT LEVEL. • YOUTH CAREER WORKSHOP</span>
          <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-ja-purple/40 text-white text-[10px] font-bold uppercase border border-ja-purple/50">Registration Open</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 pt-8 sm:pt-12">

        {/* Editorial Top Section Header */}
        <div className="mb-10 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-7 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ja-purple/25 border border-ja-purple/40 text-white text-xs font-bold tracking-widest uppercase mb-3 shadow-[0_0_20px_rgba(118,83,173,0.3)]">
              <span className="w-2 h-2 rounded-full bg-ja-purple animate-ping" />
              <span>UPCOMING EVENT</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl text-white font-normal tracking-tight">
              NEXT GEN. NEXT LEVEL.
            </h1>
            <p className="text-ja-purple text-base sm:text-lg md:text-xl font-semibold mt-1">
              Building Tomorrow’s Leaders Today.
            </p>
          </div>

          <div className="md:max-w-md text-sm md:text-base text-white/80 leading-relaxed bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10">
            JA Events presents a practical, engaging workshop for young adults ready to explore their potential and prepare for the opportunities ahead. Whether you&apos;re finishing school, starting university or preparing for your first internship or job, discover how to make informed choices, build essential skills and approach your next steps with greater confidence.
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Details & Program (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-5">

            {/* Workshop Highlights Block */}
            <div className="bg-white/5 backdrop-blur-md p-5 md:p-6 rounded-2xl border border-white/10 shadow-lg flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-ja-purple" />
                  <h2 className="font-serif text-lg md:text-xl text-white font-medium">
                    What Participants Will Learn
                  </h2>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-ja-purple bg-ja-purple/20 px-2.5 py-0.5 rounded-full border border-ja-purple/30">
                  Organized by JA Events
                </span>
              </div>

              <ul className="grid grid-cols-1 gap-2.5 text-xs md:text-sm text-white/85">
                <li className="flex items-start gap-2.5 bg-white/5 rounded-xl p-3 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-ja-purple shrink-0 mt-0.5" />
                  <span>Explore career options and identify their strengths.</span>
                </li>
                <li className="flex items-start gap-2.5 bg-white/5 rounded-xl p-3 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-ja-purple shrink-0 mt-0.5" />
                  <span>Understand what employers look for in young talent.</span>
                </li>
                <li className="flex items-start gap-2.5 bg-white/5 rounded-xl p-3 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-ja-purple shrink-0 mt-0.5" />
                  <span>Discover how communication skills and professional appearance influence their future.</span>
                </li>
                <li className="flex items-start gap-2.5 bg-white/5 rounded-xl p-3 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-ja-purple shrink-0 mt-0.5" />
                  <span>Learn quick preparation tips for job interviews.</span>
                </li>
                <li className="flex items-start gap-2.5 bg-white/5 rounded-xl p-3 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-ja-purple shrink-0 mt-0.5" />
                  <span>Discover the skills needed to succeed in a changing world.</span>
                </li>
              </ul>
            </div>

            {/* Event Specs Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-start gap-3.5 hover:border-ja-purple/40 transition-colors">
                <div className="p-2.5 rounded-lg bg-ja-purple/20 text-ja-purple border border-ja-purple/30 shrink-0">
                  <Calendar className="w-5 h-5 text-ja-purple" />
                </div>
                <div>
                  <span className="text-xs text-white/50 font-medium uppercase tracking-wider block">Date</span>
                  <p className="text-sm md:text-base font-bold text-white mt-0.5">Saturday, 16 January 2027</p>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-start gap-3.5 hover:border-ja-purple/40 transition-colors">
                <div className="p-2.5 rounded-lg bg-ja-purple/20 text-ja-purple border border-ja-purple/30 shrink-0">
                  <Clock className="w-5 h-5 text-ja-purple" />
                </div>
                <div>
                  <span className="text-xs text-white/50 font-medium uppercase tracking-wider block">Time</span>
                  <p className="text-sm md:text-base font-bold text-white mt-0.5">10 AM – 1 PM</p>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10 sm:col-span-2 flex items-start gap-3.5 hover:border-ja-purple/40 transition-colors">
                <div className="p-2.5 rounded-lg bg-ja-purple/20 text-ja-purple border border-ja-purple/30 shrink-0">
                  <MapPin className="w-5 h-5 text-ja-purple" />
                </div>
                <div>
                  <span className="text-xs text-white/50 font-medium uppercase tracking-wider block">Venue</span>
                  <p className="text-sm md:text-base font-bold text-white mt-0.5">
                    Al Twar Library, Al Qusais, Dubai
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar: Fee, Sponsorship & Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10 text-center">
              <div className="flex flex-col justify-center py-1">
                <span className="text-xs text-white/50 block">Registration Fee</span>
                <span className="text-xs md:text-sm font-semibold text-white flex items-center justify-center gap-1.5 mt-0.5">
                  AED 95
                </span>
              </div>
              <div className="flex flex-col justify-center py-1 border-t sm:border-t-0 sm:border-l border-white/10">
                <span className="text-xs text-white/50 block">Status</span>
                <span className="text-xs md:text-sm font-semibold text-white flex items-center justify-center gap-1.5 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-ja-purple" /> Registration Open!
                </span>
              </div>
            </div>

            {/* Notice & Tag CTA Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs md:text-sm bg-ja-purple/20 p-4 rounded-xl border border-ja-purple/30">
              <div className="flex items-center gap-2 font-medium text-white">
                <CheckCircle2 className="w-4 h-4 text-ja-purple shrink-0" />
                <span>Organized by JA Events • Building Tomorrow’s Leaders Today.</span>
              </div>
              <div className="flex items-center gap-1.5 text-white/80 font-medium">
                <Share2 className="w-4 h-4 text-ja-purple shrink-0" />
                <span>Sponsorship Opportunities Available</span>
              </div>
            </div>

            {/* Registration Action Hub */}
            <div className="bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/15 shadow-xl flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold tracking-widest uppercase text-white flex items-center gap-1.5">
                  Registration & Inquiries
                </span>
                <span className="text-[11px] text-ja-purple font-semibold">Now Open</span>
              </div>

              {/* Active Register Now CTA Button */}
              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-xl bg-ja-purple hover:bg-ja-purple/90 text-white font-bold text-sm border border-white/20 shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                <span>Register Now</span>
                <ExternalLink className="w-4 h-4 text-white" />
              </a>

              {/* WhatsApp & Phone contact fallback */}
              <div className="flex items-center justify-between text-xs text-white/70 pt-1">
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-ja-purple" />
                  Connect: Angel Joe
                </span>
                <a
                  href="https://wa.me/971528394207?text=Hi%20JA%20Events%2C%20I%20would%20like%20more%20details%20about%20NEXT%20GEN.%20NEXT%20LEVEL."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ja-purple font-semibold hover:underline"
                >
                  +971 52 839 4207 →
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Workshop Artwork Showcase (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5">

            {/* Poster Card Container */}
            <div className="relative rounded-2xl overflow-hidden shadow-[0_10px_40px_rgba(118,83,173,0.35)] border border-white/20 bg-black/40 group">
              <div className="absolute top-3 left-3 z-20">
                <span className="px-3 py-1 rounded-full bg-ja-deep/90 backdrop-blur-md border border-ja-purple/40 text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-1.5 shadow-md">
                  Dubai Official
                </span>
              </div>
              <img
                src={posterPath}
                alt="JA Events NEXT GEN. NEXT LEVEL. – Building Tomorrow’s Leaders Today – 16 January 2027 at Al Twar Library, Al Qusais, Dubai"
                className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>

            {/* Interactive Workshop Card */}
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/15 text-center flex flex-col items-center shadow-xl">
              <span className="text-[11px] uppercase tracking-widest text-ja-purple font-extrabold mb-1 flex items-center gap-1.5">
                Upcoming Workshop
              </span>
              <h3 className="text-lg font-bold text-white mb-2">
                NEXT GEN. NEXT LEVEL.
              </h3>
              <p className="text-xs text-white/75 mb-5 max-w-sm leading-relaxed">
                Building Tomorrow’s Leaders Today. Saturday, 16 January 2027 • 10 AM – 1 PM at Al Twar Library, Al Qusais, Dubai. Registration fee: AED 95.
              </p>

              {/* Primary Register Now CTA Button */}
              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-ja-purple hover:bg-ja-purple/90 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(118,83,173,0.4)] transition-all hover:scale-[1.02] mb-3"
              >
                <span>Register Now</span>
                <ExternalLink className="w-4 h-4 text-white" />
              </a>

              <div className="text-xs text-white/70 flex items-center justify-center gap-1.5 mt-1">
                <Phone className="w-3.5 h-3.5 text-ja-purple" />
                <span>Connect: Angel Joe</span>
                <a
                  href="https://wa.me/971528394207?text=Hi%20JA%20Events%2C%20I%20would%20like%20more%20details%20about%20NEXT%20GEN.%20NEXT%20LEVEL."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ja-purple font-semibold hover:underline ml-1"
                >
                  +971 52 839 4207
                </a>
              </div>

              <p className="text-[11px] text-white/50 font-serif italic mt-4">
                Sponsorship Opportunities Available
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
