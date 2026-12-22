// Coleta dados públicos do GitHub. Token é opcional: só aumenta o limite de chamadas.
const token = process.env.GITHUB_TOKEN;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, json = true) {
  const api = url.startsWith('https://api.github.com/');
  const headers = { 'User-Agent': 'profile-telemetry' };
  if (api) headers.Accept = 'application/vnd.github+json';
  if (api && token) headers.Authorization = `Bearer ${token}`; // o token nunca sai de api.github.com
  let last;
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
      if (res.ok) return json ? await res.json() : await res.text();
      last = new Error(`${res.status} em ${url}`);
      if (res.status === 404) break;
    } catch (e) { last = e; }
    await sleep(1500 * (i + 1));
  }
  throw last;
}
const api = (p) => get(`https://api.github.com/${p}`);
const num = (v, what) => { if (!Number.isFinite(v)) throw new Error(`Valor inválido: ${what}`); return v; };

/** Calendário público de contribuições, o mesmo que aparece no perfil. */
async function calendar(user, from, to) {
  const html = await get(`https://github.com/users/${user}/contributions${from ? `?from=${from}&to=${to}` : ''}`, false);
  const tips = new Map([...html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)/g)].map((m) => [m[1], m[2].trim()]));
  const days = [...html.matchAll(/<td[^>]*data-date="([^"]+)"[^>]*>/g)].map(([tag, date]) => {
    const tip = tips.get(tag.match(/ id="([^"]+)"/)?.[1]) ?? '';
    const n = /^No contributions/.test(tip) ? 0 : Number((tip.match(/^([\d,]+) contribution/)?.[1] ?? 'x').replace(/,/g, ''));
    return { date, count: num(n, `contribuições em ${date}`), level: num(Number(tag.match(/data-level="(\d)"/)?.[1]), 'nível') };
  });
  if (days.length < 28) throw new Error('Calendário de contribuições não encontrado na página do GitHub');
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

export async function collect(user) {
  const profile = await api(`users/${user}`);
  const repos = [];
  for (let p = 1; ; p++) {
    const page = await api(`users/${user}/repos?type=owner&per_page=100&page=${p}`);
    repos.push(...page);
    if (page.length < 100) break;
  }
  const own = repos.filter((r) => !r.fork);
  const bytes = {};
  for (const r of own) for (const [l, b] of Object.entries(await api(`repos/${r.full_name}/languages`))) bytes[l] = (bytes[l] || 0) + b;
  const top = Object.entries(bytes).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const sum = top.reduce((a, [, b]) => a + b, 0);

  // Uma contribuição do dia atual em UTC ainda pode mudar; o calendário já vem assim do GitHub.
  const last = await calendar(user);
  const today = last.at(-1).date;
  const created = profile.created_at.slice(0, 10);
  const all = [], years = [];
  for (let y = Number(created.slice(0, 4)); y <= Number(today.slice(0, 4)); y++) {
    const d = (await calendar(user, `${y}-01-01`, `${y}-12-31`)).filter((x) => x.date.startsWith(String(y)) && x.date <= today);
    all.push(...d);
    years.push({ year: y, total: d.reduce((a, x) => a + x.count, 0) });
  }
  // Sequências. O dia de hoje sem contribuição não quebra a sequência atual.
  let run = 0, start = null, longest = { days: 0, from: null, to: null };
  for (const d of all) {
    if (d.count) { if (!run) start = d.date; run++; if (run > longest.days) longest = { days: run, from: start, to: d.date }; } else if (d.date !== today) run = 0;
  }
  const since = last[0].date;
  const count = async (kind, q) => num((await api(`search/${kind}?per_page=1&q=${encodeURIComponent(q)}`)).total_count, q);
  const commits = await count('commits', `author:${user}`);
  const commitsYear = await count('commits', `author:${user} author-date:>=${since}`);
  const issues = await count('issues', `author:${user} type:issue`);
  const prs = await count('issues', `author:${user} type:pr`);
  const reviews = await count('issues', `reviewed-by:${user} -author:${user} type:pr`);
  // "Contribuiu com": repositórios de outras pessoas com commit, issue ou PR no último ano.
  const others = new Set();
  const c = await api(`search/commits?per_page=100&q=${encodeURIComponent(`author:${user} author-date:>=${since} -user:${user}`)}`);
  c.items.forEach((i) => others.add(i.repository.full_name.toLowerCase()));
  const i = await api(`search/issues?per_page=100&q=${encodeURIComponent(`author:${user} created:>=${since} -user:${user}`)}`);
  i.items.forEach((x) => others.add(x.repository_url.split('/repos/')[1].toLowerCase()));

  return {
    user, updated: today, since,
    followers: num(profile.followers, 'followers'),
    repos: own.length,
    stars: num(own.reduce((a, r) => a + r.stargazers_count, 0), 'stars'),
    commits, commitsYear, issues, prs, reviews, contributedTo: others.size,
    languages: top.map(([name, b]) => ({ name, share: Math.round((b / sum) * 10000) / 100 })),
    contributions: { total: years.reduce((a, y) => a + y.total, 0), first: all.find((d) => d.count)?.date ?? created, years, current: run, longest },
    days: last,
  };
}
