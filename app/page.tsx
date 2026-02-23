"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Heart, ThumbsUp, Smile, Send, MessageCircle, CheckCircle2, Star, Sparkles } from "lucide-react";

const floatingEmojis = ["❤️", "✨", "🌸", "💜", "🌟", "🍀", "💎", "🦋"];

function FloatingParticle({ emoji, delay }: { emoji: string; delay: number }) {
  return (
    <motion.div
      className="fixed text-2xl pointer-events-none select-none z-0"
      initial={{
        x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
        y: typeof window !== "undefined" ? window.innerHeight + 100 : 900,
        opacity: 0,
        scale: 0.5,
      }}
      animate={{
        y: -150,
        opacity: [0, 0.7, 0],
        scale: [0.5, 1, 0.8],
        x: `+=${Math.random() * 100 - 50}`,
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 8,
        ease: "easeInOut",
      }}
    >
      {emoji}
    </motion.div>
  );
}

export default function SorryVarsha() {
  const [mounted, setMounted] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [guestName, setGuestName] = useState("");
  const [guestMessage, setGuestMessage] = useState("");
  const [entries, setEntries] = useState<{ name: string; msg: string; date: string }[]>([]);
  const [reactions, setReactions] = useState({ heart: 0, thumbs: 0, smile: 0, star: 0 });
  const [reacted, setReacted] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -60]);

  useEffect(() => {
    setMounted(true);
    // Version stamp — bump this string to reset all reactions for everyone
    const DATA_VERSION = "v2";
    if (localStorage.getItem("varsha-data-version") !== DATA_VERSION) {
      localStorage.removeItem("varsha-reactions");
      localStorage.removeItem("varsha-reacted");
      localStorage.setItem("varsha-data-version", DATA_VERSION);
    }
    const savedEntries = JSON.parse(localStorage.getItem("varsha-guestbook") || "[]");
    const savedReactions = JSON.parse(
      localStorage.getItem("varsha-reactions") ||
      '{"heart":0,"thumbs":0,"smile":0,"star":0}'
    );
    const savedReacted = JSON.parse(localStorage.getItem("varsha-reacted") || "[]");
    setEntries(savedEntries);
    setReactions(savedReactions);
    setReacted(new Set(savedReacted));
  }, []);

  const saveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestMessage) return;
    const newEntry = {
      name: guestName,
      msg: guestMessage,
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    };
    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem("varsha-guestbook", JSON.stringify(updatedEntries));
    setGuestName("");
    setGuestMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const deleteEntry = (idx: number) => {
    const updated = entries.filter((_, i) => i !== idx);
    setEntries(updated);
    localStorage.setItem("varsha-guestbook", JSON.stringify(updated));
  };

  const addReaction = (type: "heart" | "thumbs" | "smile" | "star") => {
    if (reacted.has(type)) return;
    const newReactions = { ...reactions, [type]: reactions[type] + 1 };
    const newReacted = new Set(reacted);
    newReacted.add(type);
    setReactions(newReactions);
    setReacted(newReacted);
    localStorage.setItem("varsha-reactions", JSON.stringify(newReactions));
    localStorage.setItem("varsha-reacted", JSON.stringify([...newReacted]));
  };

  const moveNoButton = () => {
    const range = 180;
    setNoPos({
      x: (Math.random() - 0.5) * range * 2,
      y: (Math.random() - 0.5) * range * 2,
    });
  };

  const handleAccept = () => {
    setAccepted(true);
    setConfetti(true);
    setTimeout(() => setConfetti(false), 4000);
  };

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen bg-[#0a0a14] text-white overflow-x-hidden font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-violet-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-pink-600/15 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] bg-indigo-500/10 rounded-full blur-[80px]" />
      </div>

      {/* Floating Particles */}
      {floatingEmojis.map((emoji, i) => (
        <FloatingParticle key={i} emoji={emoji} delay={i * 1.5} />
      ))}

      {/* Confetti burst on accept */}
      <AnimatePresence>
        {confetti &&
          Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="fixed z-50 text-2xl pointer-events-none"
              style={{ left: "50%", top: "45%" }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: (Math.random() - 0.5) * 600,
                y: (Math.random() - 0.5) * 400,
                opacity: 0,
                scale: Math.random() + 0.5,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 + Math.random(), ease: "easeOut" }}
            >
              {["🎉", "✨", "💜", "🌟", "🎊", "💫", "🌸"][Math.floor(Math.random() * 7)]}
            </motion.div>
          ))}
      </AnimatePresence>

      {/* ─── SECTION 1 – HERO ─── */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6">
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
            className="text-7xl mb-8 inline-block"
          >
            🌸
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-6xl md:text-8xl font-black tracking-tight mb-6"
          >
            <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">
              Hey Varsha
            </span>{" "}
            <motion.span
              animate={{ rotate: [0, 14, -14, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, delay: 1 }}
              className="inline-block"
            >
              👋
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="text-xl md:text-2xl text-white/60 mb-12 leading-relaxed"
          >
            I built this little corner of the internet just to say one thing properly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex flex-col items-center gap-2 text-white/40"
          >
            <span className="text-sm tracking-widest uppercase">Scroll to continue</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              className="text-2xl"
            >
              ↓
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── SECTION 2 – THE APOLOGY ─── */}
      <section className="relative z-10 py-28 px-6 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl w-full"
        >
          {/* Glass card */}
          <div className="relative bg-white/[0.05] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden">
            {/* Card glow */}
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-pink-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative">
              <p className="text-sm font-semibold tracking-widest text-violet-400 uppercase mb-4">
                A sincere message
              </p>
              <h2 className="text-4xl font-black text-white mb-8">
                About earlier today...
              </h2>

              <div className="space-y-4 text-white/70 text-lg leading-relaxed mb-10">
                <p>
                  I realized my words came out way harsher than I intended. I know everyone is carrying their own load, and I truly respect your time and effort every single day.
                </p>
                <p>
                  Things got stressful, but being rude wasn't the right call — and I shouldn't have put that on you. That was genuinely my bad. 🙏
                </p>
                <p className="text-white/50 italic">
                  No hard feelings? Let's reset and crush the next phase together 🚀
                </p>
              </div>

              {/* Peace Treaty */}
              <AnimatePresence mode="wait">
                {!accepted ? (
                  <motion.div
                    key="buttons"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-wrap items-center justify-center gap-6 relative"
                    style={{ minHeight: "80px" }}
                  >
                    <motion.button
                      id="yes-button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleAccept}
                      className="px-8 py-4 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all"
                    >
                      Yes, we're good 🙂
                    </motion.button>

                    <motion.button
                      id="no-button"
                      animate={{ x: noPos.x, y: noPos.y }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      onMouseEnter={moveNoButton}
                      onTouchStart={moveNoButton}
                      onClick={moveNoButton}
                      className="px-8 py-4 bg-white/5 border border-white/10 text-white/50 rounded-2xl font-bold text-lg cursor-pointer select-none"
                    >
                      Still mad 😤
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="accepted"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="flex flex-col items-center gap-4 py-4"
                  >
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ repeat: 2, duration: 0.4 }}
                    >
                      <CheckCircle2 size={56} className="text-emerald-400" />
                    </motion.div>
                    <p className="text-2xl font-bold text-emerald-400">Peace treaty accepted! ✨</p>
                    <p className="text-white/50">We're officially good. Let's go! 🚀</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── SECTION 3 – APPRECIATION CARDS ─── */}
      <section className="relative z-10 py-20 px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold tracking-widest text-pink-400 uppercase mb-3">
            Things I genuinely mean
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Why I value our team</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: "💪",
              title: "Hard Work",
              desc: "Your efforts in this project don't go unnoticed. We're juggling a ton, and you show up every time.",
              color: "from-violet-500/20 to-violet-600/5",
              border: "border-violet-500/20",
            },
            {
              icon: "🤝",
              title: "Team Spirit",
              desc: "We might butt heads, but at the end of the day we get things done. That's a rare thing.",
              color: "from-pink-500/20 to-pink-600/5",
              border: "border-pink-500/20",
            },
            {
              icon: "🚀",
              title: "Moving Forward",
              desc: "Let's crush this next phase together. No more awkward silences in standups! 😄",
              color: "from-indigo-500/20 to-indigo-600/5",
              border: "border-indigo-500/20",
            },
          ].map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative bg-gradient-to-br ${card.color} border ${card.border} backdrop-blur-xl rounded-3xl p-8 shadow-xl transition-all`}
            >
              <span className="text-4xl mb-4 block">{card.icon}</span>
              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-white/60 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── SECTION 4 – REACTIONS & GUESTBOOK ─── */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-sm font-semibold tracking-widest text-violet-400 uppercase mb-3">
              Your turn
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-white">Say something back</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Left – Contact & Reactions */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-8"
            >
              {/* WhatsApp CTA */}
              <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-7 backdrop-blur-xl">
                <h3 className="text-xl font-bold text-white mb-2">Reply directly</h3>
                <p className="text-white/50 mb-6 text-sm">
                  If you'd rather talk it out, shoot me a message on WhatsApp.
                </p>
                <a
                  id="whatsapp-link"
                  href="https://wa.me/917022709062?text=Hey%2C%20saw%20the%20website.%20Peace%20treaty%20accepted!%20%E2%9C%A8"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#1db954] transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/40"
                >
                  <MessageCircle size={20} />
                  Open WhatsApp
                </a>
              </div>

              {/* Reactions */}
              <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-7 backdrop-blur-xl">
                <h3 className="text-xl font-bold text-white mb-2">Leave a reaction</h3>
                <p className="text-white/50 mb-6 text-sm">
                  One tap is enough. One-time only! 😄
                </p>
                <div className="flex flex-wrap gap-3">
                  {(
                    [
                      { type: "smile", icon: <Smile className="text-yellow-400" size={22} /> },
                      { type: "heart", icon: <Heart className="text-rose-400" size={22} /> },
                      { type: "thumbs", icon: <ThumbsUp className="text-blue-400" size={22} /> },
                      { type: "star", icon: <Star className="text-amber-400" size={22} /> },
                    ] as const
                  ).map(({ type, icon }) => (
                    <motion.button
                      id={`reaction-${type}`}
                      key={type}
                      whileTap={{ scale: 0.85 }}
                      whileHover={{ scale: reacted.has(type) ? 1 : 1.1 }}
                      onClick={() => addReaction(type)}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${reacted.has(type)
                        ? "bg-white/10 border border-white/10 text-white/40 cursor-not-allowed"
                        : "bg-white/[0.06] border border-white/15 text-white hover:bg-white/10 cursor-pointer"
                        }`}
                    >
                      {icon}
                      <span>{reactions[type]}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right – Guestbook */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-white/[0.04] border border-white/10 rounded-3xl p-7 backdrop-blur-xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <Sparkles size={22} className="text-violet-400" />
                <h3 className="text-xl font-bold text-white">Digital Guestbook</h3>
              </div>

              <form onSubmit={saveEntry} className="flex flex-col gap-3 mb-6">
                <input
                  id="guest-name"
                  type="text"
                  placeholder="Your name (Varsha? 👀)"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  maxLength={30}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 transition text-sm"
                />
                <textarea
                  id="guest-message"
                  placeholder="Say something honest..."
                  value={guestMessage}
                  onChange={(e) => setGuestMessage(e.target.value)}
                  maxLength={150}
                  rows={3}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 transition resize-none text-sm"
                />
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2 py-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-xl font-semibold text-sm"
                    >
                      <CheckCircle2 size={16} /> Message dropped! ✨
                    </motion.div>
                  ) : (
                    <motion.button
                      key="submit"
                      id="submit-guestbook"
                      whileTap={{ scale: 0.97 }}
                      type="submit"
                      disabled={!guestName || !guestMessage}
                      className="flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 transition disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Send size={16} /> Drop a Message
                    </motion.button>
                  )}
                </AnimatePresence>
              </form>

              {/* Entries */}
              <div className="max-h-56 overflow-y-auto pr-1 space-y-3 scrollbar-thin">
                {entries.length === 0 ? (
                  <p className="text-white/30 text-sm text-center py-4">
                    Be the first to leave a message 🌸
                  </p>
                ) : (
                  entries.map((entry, idx) => (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={idx}
                      className="group bg-white/5 border border-white/[0.08] p-4 rounded-xl text-sm relative"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-white/90">{entry.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-white/30">{entry.date}</span>
                          <button
                            onClick={() => deleteEntry(idx)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-white/20 hover:text-rose-400 text-base leading-none font-bold"
                            title="Remove entry"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                      <p className="text-white/55 leading-snug">{entry.msg}</p>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="relative z-10 py-12 text-center border-t border-white/5">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white/25 text-sm"
        >
          Made with 💜 & a lot of regret • Sorry, Varsha.
        </motion.p>
      </footer>
    </div>
  );
}
