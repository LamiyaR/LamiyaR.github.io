import { useEffect, useState } from "react";

const CACHE_KEY = "lr-gh-v1";
const TTL_MS = 10 * 60 * 1000; // 10 minutes

// Fallback snapshot used if the API rate-limits or fails.
// Update by running the (future) `npm run snapshot` script.
const FALLBACK = {
  user: {
    login: "LamiyaR",
    followers: 0,
    following: 0,
    public_repos: 12,
    avatar_url: "/images/IMG_5694.jpg",
    html_url: "https://github.com/LamiyaR",
  },
  repos: [
    {
      name: "AI_Assisted_Pancreatic_Cancer_Using_Non_Contrast_CT_Scan",
      description: "3D U-Net + Vision Transformer for pancreatic tumor detection on non-contrast CT.",
      stargazers_count: 0,
      language: "Python",
      updated_at: "2025-09-15T00:00:00Z",
      html_url: "https://github.com/LamiyaR/AI_Assisted_Pancreatic_Cancer_Using_Non_Contrast_CT_Scan",
    },
    {
      name: "Spector_Watchful_AI",
      description: "Real-time YOLOv8 surveillance at 30 FPS with fairness-aware sampling.",
      stargazers_count: 0,
      language: "Python",
      updated_at: "2024-12-01T00:00:00Z",
      html_url: "https://github.com/LamiyaR/Spector_Watchful_AI",
    },
    {
      name: "Ecommerce_Book_Selling_Website_Novella_Nest",
      description: "Django + TensorFlow book marketplace with realtime chat and recs.",
      stargazers_count: 0,
      language: "Python",
      updated_at: "2024-06-01T00:00:00Z",
      html_url: "https://github.com/LamiyaR/Ecommerce_Book_Selling_Website_Novella_Nest",
    },
  ],
  languages: { Python: 55, JavaScript: 28, HTML: 9, CSS: 8 },
  lastCommit: { repo: "AI_Assisted_Pancreatic_Cancer", when: "2025-09-15T00:00:00Z" },
  source: "fallback",
};

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { ts, data } = JSON.parse(raw);
    if (Date.now() - ts > TTL_MS) return null;
    return data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {}
}

export function useGithub(username = "LamiyaR") {
  const [data, setData] = useState(() => readCache());
  const [loading, setLoading] = useState(!data);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    if (readCache()) return;

    async function go() {
      setLoading(true);
      try {
        const headers = { Accept: "application/vnd.github+json" };
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { headers }),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, { headers }),
        ]);
        if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API error");

        const user = await userRes.json();
        const repos = await reposRes.json();

        // language distribution from repo .language field
        const langs = {};
        for (const r of repos) {
          if (!r.language) continue;
          langs[r.language] = (langs[r.language] || 0) + 1;
        }
        const total = Object.values(langs).reduce((a, b) => a + b, 0) || 1;
        const languages = Object.fromEntries(
          Object.entries(langs)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 6)
            .map(([k, v]) => [k, Math.round((v / total) * 100)])
        );

        const lastRepo = repos[0];
        const lastCommit = lastRepo
          ? { repo: lastRepo.name, when: lastRepo.pushed_at || lastRepo.updated_at }
          : null;

        const topRepos = repos
          .filter((r) => !r.fork)
          .sort((a, b) => (b.stargazers_count - a.stargazers_count) || (new Date(b.updated_at) - new Date(a.updated_at)))
          .slice(0, 6);

        const payload = {
          user: {
            login: user.login,
            followers: user.followers,
            following: user.following,
            public_repos: user.public_repos,
            avatar_url: user.avatar_url,
            html_url: user.html_url,
          },
          repos: topRepos,
          languages,
          lastCommit,
          source: "live",
        };

        if (!cancelled) {
          writeCache(payload);
          setData(payload);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e.message);
          setData(FALLBACK);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    go();
    return () => { cancelled = true; };
  }, [username]);

  return { data, loading, error };
}
