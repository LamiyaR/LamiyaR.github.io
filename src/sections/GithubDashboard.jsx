import React from "react";
import { motion } from "framer-motion";
import { Github, Star, GitCommitHorizontal, ExternalLink, Clock } from "lucide-react";
import { useGithub } from "../hooks/useGithub";
import { COLORS } from "../theme";

function timeAgo(iso) {
  if (!iso) return "—";
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.round(diff / 60000);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d}d ago`;
  const mo = Math.round(d / 30);
  if (mo < 12) return `${mo}mo ago`;
  return `${Math.round(mo / 12)}y ago`;
}

function LanguageBar({ langs }) {
  const entries = Object.entries(langs || {});
  if (!entries.length) return null;
  return (
    <div>
      <div className="flex h-3 rounded-full overflow-hidden border border-white/10">
        {entries.map(([k, v], i) => (
          <div
            key={k}
            style={{
              width: `${v}%`,
              background: ["#7a1f2b", "#ede7d3", "#16284f", "#9d2a39", "#b9526a", "#ffffff"][i % 6],
              opacity: 0.85,
            }}
            title={`${k}: ${v}%`}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-[11px] opacity-80">
        {entries.map(([k, v], i) => (
          <span key={k} className="font-mono">
            <span
              className="inline-block w-2 h-2 rounded-full mr-1 align-middle"
              style={{ background: ["#7a1f2b", "#ede7d3", "#16284f", "#9d2a39", "#b9526a", "#ffffff"][i % 6] }}
            />
            {k} · {v}%
          </span>
        ))}
      </div>
    </div>
  );
}

export function GithubDashboard() {
  const { data, loading, error } = useGithub("LamiyaR");

  return (
    <section id="github" className="py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <div>
            <span
              className="px-3 py-1 text-[10px] tracking-editorial font-extrabold uppercase inline-block rounded-full mb-3"
              style={{ background: COLORS.burgundy, color: "#fff" }}
            >
              LIVE FROM THE COMMIT LOG
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight flex items-center gap-3">
              <Github className="w-9 h-9" />
              GitHub dispatch.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {data?.lastCommit && (
              <div className="flex items-center gap-2 text-sm text-white/80">
                <span className="pulse-dot inline-block w-2 h-2 rounded-full bg-burgundy" />
                <span>
                  Last shipped <strong className="text-white">{timeAgo(data.lastCommit.when)}</strong> to{" "}
                  <em>{data.lastCommit.repo}</em>
                </span>
              </div>
            )}
            <a
              href="https://github.com/LamiyaR"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/20 hover:bg-white hover:text-navy-900 transition text-sm"
            >
              @LamiyaR <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {loading && (
          <div className="rounded-2xl p-8 border border-white/15 bg-white/5 text-center text-white/70">
            Fetching live data from GitHub…
          </div>
        )}

        {data && (
          <div className="grid lg:grid-cols-[1fr,1.4fr] gap-6">
            {/* Stats + Languages */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl p-6 border border-white/15 bg-white/5 space-y-5"
            >
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <div className="text-3xl font-display font-extrabold" style={{ color: COLORS.cream }}>
                    {data.user.public_repos}
                  </div>
                  <div className="text-[11px] uppercase tracking-widest opacity-70 mt-1">Repos</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-extrabold" style={{ color: COLORS.cream }}>
                    {data.user.followers}
                  </div>
                  <div className="text-[11px] uppercase tracking-widest opacity-70 mt-1">Followers</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-extrabold" style={{ color: COLORS.cream }}>
                    {data.user.following}
                  </div>
                  <div className="text-[11px] uppercase tracking-widest opacity-70 mt-1">Following</div>
                </div>
              </div>

              <div>
                <div className="text-[11px] uppercase tracking-widest opacity-70 mb-2">Language mix</div>
                <LanguageBar langs={data.languages} />
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="text-[11px] uppercase tracking-widest opacity-70 mb-2">Contribution graph</div>
                <img
                  src={`https://ghchart.rshah.org/7a1f2b/LamiyaR`}
                  alt="GitHub contribution graph for LamiyaR"
                  className="w-full rounded"
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              </div>

              {error && (
                <p className="text-[11px] opacity-60 italic">
                  Showing snapshot — live API was rate-limited.
                </p>
              )}
            </motion.div>

            {/* Top Repos */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="space-y-3"
            >
              <div className="text-[11px] uppercase tracking-widest opacity-70 px-1">Recent repositories</div>
              {data.repos.slice(0, 6).map((r) => (
                <a
                  key={r.name}
                  href={r.html_url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="block rounded-xl p-4 border border-white/15 bg-white/5 hover:bg-white/10 transition focus-ring"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[15px] font-semibold truncate">{r.name}</span>
                        <ExternalLink className="w-3 h-3 opacity-50 shrink-0" />
                      </div>
                      {r.description && (
                        <p className="text-[13px] opacity-80 mt-1 leading-snug line-clamp-2">
                          {r.description}
                        </p>
                      )}
                      <div className="flex items-center gap-3 mt-2 text-[11px] opacity-70">
                        {r.language && <span>· {r.language}</span>}
                        {typeof r.stargazers_count === "number" && (
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3 h-3" /> {r.stargazers_count}
                          </span>
                        )}
                        {r.updated_at && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {timeAgo(r.updated_at)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
