/** @type {import('next').NextConfig} */

// Permanent redirects from removed duplicate debates to the kept twin, so any
// links shared before removal keep working instead of 404ing. Covers the three
// per-session paths (/archive, /brief, /who). See archive de-duplication 2026-06-16.
const DUPLICATE_REDIRECTS = {
  'eu-build-army-a9hm': 'eu-build-army-gf85',
  'possible-reverse-downfall-empire-like-eu-l8te': 'possible-reverse-downfall-empire-like-eu-8ne5',
  'whether-uk-seek-rejoin-european-union-2zu5': 'whether-united-kingdom-rejoin-european-union-ack5',
  'advertising-communication-strategies-designed-effectively-reduce-hwk0': 'designing-advertising-restrictions-counter-messaging-strategies-b5x0',
  'if-europe-pursues-degrowth-benefits-environment-is7z': 'win-european-degrowth-planet-china-nobody-sq9u',
  'rise-trump-predicted-before-happened-history-mrq5': 'trump-s-rise-predicted-conditions-made-tbsd',
  'tax-policy-maintains-welfare-state-while-cdb6': 'tax-policy-supports-welfare-state-while-o1dz',
  // 27 Oct 2026: article sessions from before the central-claim fix, regenerated
  // with the same question and article (Alex's choice; backups in secrets/backups,
  // tlc_<code>_before_regen_20261027_184245.json). rvlb was shared on X on 24 Oct.
  'radical-right-movements-strengthen-european-cooperation-rvlb': 'radical-right-movements-strengthen-european-cooperation-vftn',
  'one-man-dominate-democracy-thirty-years-w65a': 'one-man-dominate-democracy-thirty-years-xe9c',
  'rising-prices-alone-decide-people-vote-qw5v': 'rising-prices-alone-decide-people-vote-r6nx',
  // Climate session: the first production rerun (9j37) scored 2/6 and was replaced too.
  'bear-main-cost-climate-disaster-recovery-cz0l': 'bear-main-cost-climate-disaster-recovery-lk8o',
  'bear-main-cost-climate-disaster-recovery-9j37': 'bear-main-cost-climate-disaster-recovery-lk8o',
  // Starlink session: invented Friedman-Pinochet episode in the original (Alex's choice).
  'one-private-company-control-infrastructure-critical-tj3a': 'one-private-company-control-infrastructure-critical-qhbl',
  // France unrest: original NRC article no longer readable, rerun with the AP report on the same events.
  'there-so-much-unrest-france-turned-hn84': 'there-so-much-unrest-france-turned-6giy',
  // Liberal citizen: etfy was debated against the previous question's immigration
  // article, which stayed attached after "Ask a new question" (fixed in the reset
  // in pages/index.js). The first rerun, k1l1, gave Arendt two cards; the second,
  // 5qdp, turned the question into one about Hungary (factual anchors).
  'liberalism-own-produce-liberal-citizen-etfy': 'liberalism-own-produce-liberal-citizen-jahp',
  'liberalism-own-produce-liberal-citizen-k1l1': 'liberalism-own-produce-liberal-citizen-jahp',
  'liberalism-own-produce-liberal-citizen-5qdp': 'liberalism-own-produce-liberal-citizen-jahp',
};

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    const out = [];
    for (const [from, to] of Object.entries(DUPLICATE_REDIRECTS)) {
      for (const base of ['/archive', '/brief', '/who']) {
        out.push({ source: `${base}/${from}`, destination: `${base}/${to}`, permanent: true });
      }
    }
    return out;
  },
};

module.exports = nextConfig;
