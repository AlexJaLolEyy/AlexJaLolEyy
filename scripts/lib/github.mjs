const QUERY = `
query ($login: String!, $since90: GitTimestamp!, $since30: GitTimestamp!) {
  viewer {
  login
  ... on User {
      id
      contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { contributionCount } } } restrictedContributionsCount }
      repositories(ownerAffiliations: OWNER, isFork: false, first: 50, orderBy: { field: PUSHED_AT, direction: DESC }) {
        nodes { name pushedAt refs(refPrefix: "refs/heads/", first: 20) { nodes { name target { ... on Commit { history(since: $since90, first: 100) { nodes { oid author { user { login } } } } } } } } }
      }
    }
  }
}
`;

/**
 * @param {string} token
 * @param {string} login
 */
export async function fetchActivity(token, login) {
  const now = new Date();
  const since90 = new Date(now);
  since90.setDate(since90.getDate() - 90);
  const since30 = new Date(now);
  since30.setDate(since30.getDate() - 30);

  const body = {
    query: QUERY,
    variables: {
      login,
      since90: since90.toISOString(),
      since30: since30.toISOString(),
    },
  };

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'AlexJaLolEyy-profile-build',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0].message);

  const viewer = json.data?.viewer;
  if (!viewer?.id) throw new Error('No viewer');

  const coll = viewer.contributionsCollection;
  const contributions12 =
    (coll?.contributionCalendar?.totalContributions ?? 0) +
    (coll?.restrictedContributionsCount ?? 0);

  const weeks = (coll?.contributionCalendar?.weeks ?? []).map((w) =>
    w.contributionDays.reduce((a, d) => a + d.contributionCount, 0),
  );
  while (weeks.length < 52) weeks.unshift(0);
  const last52 = weeks.slice(-52);

  const oids = new Set();
  let activeRepos30 = 0;
  for (const repo of viewer.repositories?.nodes ?? []) {
    const pushed = repo.pushedAt ? new Date(repo.pushedAt) : null;
    if (pushed && pushed >= since30) activeRepos30 += 1;
    for (const ref of repo.refs?.nodes ?? []) {
      const nodes = ref.target?.history?.nodes ?? [];
      for (const c of nodes) {
        if (c.author?.user?.login === viewer.login) oids.add(c.oid);
      }
    }
  }

  const languages = await fetchLanguages(token, viewer.login);

  const updated = now.toISOString().slice(0, 10);

  return {
    commits90: oids.size,
    contributions12,
    activeRepos30,
    weeks: last52,
    languages,
    updated,
  };
}

async function fetchLanguages(token, login) {
  const q = `
  query {
    viewer {
      repositories(ownerAffiliations: OWNER, isFork: false, first: 30) {
        nodes {
          languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
            edges { size node { name color } }
          }
        }
      }
    }
  }`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'AlexJaLolEyy-profile-build',
    },
    body: JSON.stringify({ query: q }),
  });
  const json = await res.json();
  /** @type {Map<string, { size: number; color: string }>} */
  const map = new Map();
  const ignore = new Set(['HTML', 'CSS', 'SCSS']);
  for (const repo of json.data?.viewer?.repositories?.nodes ?? []) {
    for (const edge of repo.languages?.edges ?? []) {
      const name = edge.node.name;
      if (ignore.has(name)) continue;
      const prev = map.get(name) ?? { size: 0, color: edge.node.color };
      prev.size += edge.size;
      map.set(name, prev);
    }
  }
  const sorted = [...map.entries()].sort((a, b) => b[1].size - a[1].size).slice(0, 5);
  const total = sorted.reduce((s, [, v]) => s + v.size, 0) || 1;
  return sorted.map(([name, v]) => ({
    name,
    pct: Math.round((v.size / total) * 100),
    color: v.color || '#888888',
  }));
}