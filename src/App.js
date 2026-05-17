import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Trophy, Users, Shirt, Megaphone, PlaySquare, Handshake, Star, CalendarDays, Target, Globe } from "lucide-react";

export default function NYCJuniorsCricketAcademy() {
  const teams = [
    {
      name: "NYC Kingsmen",
      logo: "https://i.imgur.com/3TytB8t.png"
    },
    {
      name: "NYC Sixerz",
      logo: "https://i.imgur.com/LNmBEbv.png"
    },
    {
      name: "Brooklyn Titans",
      logo: "https://i.imgur.com/q0P2ssK.png"
    }
  ];

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.heroOverlay} />
        <div style={styles.containerGrid}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={styles.heroText}>
            <img
              src="https://i.imgur.com/CNAdQGG.png"
              alt="NYC Juniors Logo"
              style={{
                width: "180px",
                height: "180px",
                objectFit: "contain",
                marginBottom: "20px",
                filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.35))"
              }}
            />

            <div style={styles.pill}><Star size={16} /> Est. 2025 • Brooklyn, New York</div>

            <h1 style={styles.h1}>NYC Juniors<br /><span style={styles.gradientText}>Cricket Academy</span></h1>

            <p style={styles.lead}>Building the next generation of cricketers across Brooklyn and the Tri-State area through training, youth development, competitive matches, and team opportunities.</p>

            <div style={styles.buttonRow}>
              <a href="mailto:nycjuniorscricket@gmail.com" style={styles.primaryButton}>Join / Contact Us</a>
              <a href="#sponsors" style={styles.secondaryButton}>Become a Sponsor</a>
            </div>

            <div style={styles.contactRow}>
              <span style={styles.contactItem}><MapPin size={18} /> Brooklyn + Tri-State</span>
              <span style={styles.contactItem}><Globe size={18} /> @nyc.jrs</span>
              <span style={styles.contactItem}><Mail size={18} /> nycjuniorscricket@gmail.com</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <div style={styles.eventCardOuter}>
              <div style={styles.eventCard}>
                <div>
                  <p style={styles.kicker}>FEATURED EVENT</p>
                  <h2 style={styles.eventTitle}>U23 T20 Independence Cup 2026</h2>
                  <p style={styles.eventSub}>July 3rd–5th • Cash incentives • Sponsored by BigApple Cricket League</p>
                </div>

                <div style={styles.trophyCircle}><Trophy size={92} /></div>

                <p style={styles.eventNote}>Teams may add two impact players age 23 or older. Registration: bigapplecricket@gmail.com or nycjuniorscricket@gmail.com</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section style={styles.sectionDark}>
        <div style={styles.container}>
          <div style={styles.cards3}>
            <InfoCard icon={<Users />} title="Youth Development" text="Training focused on fundamentals, confidence, discipline, teamwork, and real match experience." />
            <InfoCard icon={<Target />} title="Competitive Teams" text="Players can grow into team opportunities through NYC Kingsmen, NYC Sixerz, and Brooklyn Titans." />
            <InfoCard icon={<CalendarDays />} title="Matches & Events" text="Practice matches, tournaments, academy events, and U23 cricket opportunities across the area." />
          </div>
        </div>
      </section>

      <section id="teams" style={styles.sectionMain}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <div>
              <p style={styles.goldSmall}>OUR TEAMS</p>
              <h2 style={styles.h2}>Three teams. One academy.</h2>
            </div>
            <p style={styles.sectionText}>NYC Juniors gives young cricketers a pathway to compete, improve, and represent their community.</p>
          </div>

          <div style={styles.cards3}>
            {teams.map((team) => (
              <motion.div whileHover={{ y: -6 }} key={team.name} style={styles.card}>
                {team.logo ? (
                  <img
                    src={team.logo}
                    alt={team.name}
                    style={{
                      width: "140px",
                      height: "140px",
                      objectFit: "contain",
                      marginBottom: "20px"
                    }}
                  />
                ) : (
                  <div style={styles.iconBox}><Trophy size={36} /></div>
                )}
                <h3 style={styles.cardTitle}>{team.name}</h3>
                <p style={styles.cardText}>Player development, team culture, and competitive cricket under the NYC Juniors umbrella.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="sponsors" style={styles.sponsorSection}>
        <div style={styles.container}>
          <div style={styles.centerHeader}>
            <p style={styles.goldSmall}>SPONSORSHIP</p>
            <h2 style={styles.h2}>Support youth cricket. Grow your brand.</h2>
            <p style={styles.centerText}>Partner with NYC Juniors to help build cricket in Brooklyn and the Tri-State area. Sponsor branding can appear in team media, promotions, kits, uniforms, and event content.</p>
          </div>

          <div style={styles.cards3}>
            <SponsorFeature icon={<Megaphone />} title="Promoted by the Team" text="Your brand can be promoted across team platforms, academy events, and community content." />
            <SponsorFeature icon={<PlaySquare />} title="Featured in Team Media" text="Sponsor branding can appear in team photos, videos, graphics, and digital posts." />
            <SponsorFeature icon={<Shirt />} title="Branding on Kits" text="Logos can be placed on jerseys, training gear, and uniforms depending on sponsorship level." />
          </div>

          <div style={styles.tierBox}>
            <div>
              <h3 style={styles.h3}>Different levels. Different placements. All impactful.</h3>
              <p style={styles.cardText}>Sponsors are recognized based on contribution level. Larger packages can receive premium placement, while smaller packages still help fund equipment, uniforms, training, and opportunities for young athletes.</p>
            </div>
            <div style={styles.tierList}>
              <Tier title="Premium Sponsor" amount="$500+" text="Featured prominently, including center jersey placement when available." />
              <Tier title="Standard Sponsor" amount="$100–$499" text="Strong visibility on team media, apparel, or selected sponsor areas." />
              <Tier title="Supporter Sponsor" amount="$50–$99" text="Community supporter placement such as sleeve, shoulder, or digital recognition." />
            </div>
          </div>
        </div>
      </section>

      <section style={styles.sectionDark}>
        <div style={styles.finalBox}>
          <Handshake size={50} color="#facc15" />
          <h2 style={styles.h2}>Join us. Support youth. Build champions. Grow cricket.</h2>
          <p style={styles.centerText}>Players, parents, sponsors, and community partners can contact NYC Juniors Cricket Academy to get involved.</p>
          <div style={styles.buttonRowCenter}>
            <a href="mailto:nycjuniorscricket@gmail.com" style={styles.primaryButton}>nycjuniorscricket@gmail.com</a>
            <a href="https://instagram.com/nyc.jrs" style={styles.secondaryButton}>Instagram: @nyc.jrs</a>
          </div>
        </div>
      </section>
    </div>
  );
}

function LogoBadge() {
  return (
    <div style={styles.logoWrap}>
      <div style={styles.logoBadge}>
        <div style={styles.logoTop}>NYC JUNIORS</div>
        <Trophy color="#facc15" size={34} />
        <div style={styles.logoMain}>CRICKET</div>
        <div style={styles.logoBottom}>EST. 2025 • NEW YORK</div>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, text }) {
  return (
    <div style={styles.card}>
      <div style={styles.goldIcon}>{React.cloneElement(icon, { size: 38 })}</div>
      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.cardText}>{text}</p>
    </div>
  );
}

function SponsorFeature({ icon, title, text }) {
  return (
    <div style={styles.cardGoldBorder}>
      <div style={styles.goldIcon}>{React.cloneElement(icon, { size: 34 })}</div>
      <h3 style={styles.cardTitleSmall}>{title}</h3>
      <p style={styles.cardText}>{text}</p>
    </div>
  );
}

function Tier({ title, amount, text }) {
  return (
    <div style={styles.tierCard}>
      <div style={styles.tierTop}>
        <h4 style={styles.tierTitle}>{title}</h4>
        <span style={styles.amount}>{amount}</span>
      </div>
      <p style={styles.tierText}>{text}</p>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#07111f", color: "white", fontFamily: "Inter, Arial, sans-serif", overflowX: "hidden" },
  hero: { position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", padding: "70px 24px" },
  heroOverlay: { position: "absolute", inset: 0, background: "radial-gradient(circle at top left, rgba(185,28,28,.45), transparent 35%), radial-gradient(circle at top right, rgba(212,175,55,.35), transparent 30%), linear-gradient(135deg,#07111f,#0b1629 50%,#05070c)" },
  container: { width: "100%", maxWidth: 1200, margin: "0 auto" },
  containerGrid: { position: "relative", width: "100%", maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, alignItems: "center" },
  heroText: { maxWidth: 620 },
  logoWrap: { marginBottom: 24 },
  logoBadge: { height: 140, width: 140, borderRadius: "50%", border: "4px solid #facc15", background: "#07111f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", boxShadow: "0 25px 60px rgba(250,204,21,.18)" },
  logoTop: { color: "#fde047", fontSize: 13, fontWeight: 900, letterSpacing: 2 },
  logoMain: { color: "white", fontSize: 24, fontWeight: 900, lineHeight: 1 },
  logoBottom: { color: "#fde047", fontSize: 10, marginTop: 5 },
  pill: { display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid rgba(250,204,21,.45)", background: "rgba(250,204,21,.12)", color: "#fef08a", padding: "9px 14px", borderRadius: 999, fontSize: 14, fontWeight: 700, marginBottom: 24 },
  h1: { fontSize: "clamp(48px, 7vw, 86px)", lineHeight: .95, margin: 0, fontWeight: 950, letterSpacing: -2 },
  gradientText: { background: "linear-gradient(90deg,#fde047,#f59e0b,#ef4444)", WebkitBackgroundClip: "text", color: "transparent" },
  lead: { marginTop: 24, color: "#dbeafe", fontSize: 20, lineHeight: 1.6 },
  buttonRow: { display: "flex", flexWrap: "wrap", gap: 16, marginTop: 32 },
  buttonRowCenter: { display: "flex", flexWrap: "wrap", gap: 16, marginTop: 32, justifyContent: "center" },
  primaryButton: { background: "#facc15", color: "#07111f", padding: "16px 24px", borderRadius: 18, textDecoration: "none", fontWeight: 900, boxShadow: "0 18px 35px rgba(250,204,21,.25)" },
  secondaryButton: { color: "white", padding: "16px 24px", borderRadius: 18, textDecoration: "none", fontWeight: 900, border: "1px solid rgba(255,255,255,.22)", background: "rgba(255,255,255,.08)" },
  contactRow: { display: "flex", flexWrap: "wrap", gap: 18, marginTop: 30, color: "#cbd5e1" },
  contactItem: { display: "flex", alignItems: "center", gap: 8 },
  eventCardOuter: { border: "1px solid rgba(255,255,255,.18)", background: "rgba(255,255,255,.08)", padding: 22, borderRadius: 32, boxShadow: "0 25px 80px rgba(0,0,0,.35)" },
  eventCard: { minHeight: 420, borderRadius: 24, padding: 32, background: "linear-gradient(135deg,#b91c1c,#0f172a,#a16207)", display: "flex", flexDirection: "column", justifyContent: "space-between" },
  kicker: { color: "#fde047", fontSize: 14, fontWeight: 950, letterSpacing: 4, margin: 0 },
  eventTitle: { fontSize: 40, lineHeight: 1.1, margin: "14px 0 0", fontWeight: 950 },
  eventSub: { color: "#d1d5db", fontSize: 16 },
  trophyCircle: { margin: "36px auto", height: 170, width: 170, borderRadius: "50%", background: "linear-gradient(135deg,#fef08a,#b45309)", color: "#07111f", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 50px rgba(250,204,21,.25)" },
  eventNote: { color: "#d1d5db", borderTop: "1px solid rgba(255,255,255,.18)", paddingTop: 20, fontSize: 14, lineHeight: 1.5 },
  sectionDark: { background: "#0a1424", padding: "80px 24px" },
  sectionMain: { background: "#07111f", padding: "80px 24px" },
  sponsorSection: { padding: "80px 24px", background: "linear-gradient(135deg,#111827,#07111f,#2a0b0b)" },
  cards3: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 },
  card: { border: "1px solid rgba(255,255,255,.12)", background: "rgba(255,255,255,.06)", borderRadius: 28, padding: 32, boxShadow: "0 22px 60px rgba(0,0,0,.18)" },
  cardGoldBorder: { border: "1px solid rgba(250,204,21,.25)", background: "rgba(255,255,255,.06)", borderRadius: 28, padding: 28 },
  goldIcon: { color: "#facc15", marginBottom: 18 },
  iconBox: { height: 80, width: 80, borderRadius: 18, background: "linear-gradient(135deg,#fde047,#ef4444)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22 },
  cardTitle: { fontSize: 28, fontWeight: 950, margin: 0 },
  cardTitleSmall: { fontSize: 22, fontWeight: 950, margin: 0 },
  cardText: { color: "#cbd5e1", lineHeight: 1.6, marginTop: 12 },
  sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginBottom: 40, flexWrap: "wrap" },
  goldSmall: { color: "#facc15", fontWeight: 900, letterSpacing: 3, fontSize: 14, margin: 0 },
  h2: { fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 950, lineHeight: 1.05, margin: "10px 0 0" },
  h3: { fontSize: 34, fontWeight: 950, lineHeight: 1.1, margin: 0 },
  sectionText: { color: "#cbd5e1", maxWidth: 520, lineHeight: 1.6, fontSize: 17 },
  centerHeader: { textAlign: "center", maxWidth: 820, margin: "0 auto 45px" },
  centerText: { color: "#cbd5e1", fontSize: 18, lineHeight: 1.6, marginTop: 16 },
  tierBox: { marginTop: 32, border: "1px solid rgba(250,204,21,.28)", background: "rgba(0,0,0,.28)", borderRadius: 32, padding: 32, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32, alignItems: "center" },
  tierList: { display: "grid", gap: 16 },
  tierCard: { border: "1px solid rgba(255,255,255,.12)", background: "rgba(255,255,255,.07)", borderRadius: 18, padding: 20 },
  tierTop: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 },
  tierTitle: { margin: 0, fontSize: 18, fontWeight: 950 },
  amount: { background: "#facc15", color: "#07111f", borderRadius: 999, padding: "6px 12px", fontSize: 14, fontWeight: 950 },
  tierText: { color: "#cbd5e1", fontSize: 14, lineHeight: 1.5, marginBottom: 0 },
  finalBox: { maxWidth: 900, margin: "0 auto", textAlign: "center" }
};
