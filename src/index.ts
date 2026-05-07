// Pretend service. Returns a runbook-shaped object so the docs have
// something believable to ground against.

type Runbook = {
  id: string;
  title: string;
  ownerTeam: string;
  cadenceDays: number;
};

const RUNBOOKS: Runbook[] = [
  { id: "auth/rotation", title: "Auth gateway certificate rotation", ownerTeam: "platform-security", cadenceDays: 90 },
  { id: "data/backfill", title: "Metrics service backfill",          ownerTeam: "data-platform",     cadenceDays: 14 },
  { id: "infra/restart", title: "Search shard rolling restart",      ownerTeam: "search-infra",      cadenceDays: 7 },
];

export const findRunbook = (id: string): Runbook | undefined =>
  RUNBOOKS.find((r) => r.id === id);

if (process.argv[1]?.endsWith("index.ts")) {
  for (const rb of RUNBOOKS) {
    console.log(`${rb.id.padEnd(24)} ${rb.ownerTeam.padEnd(20)} every ${rb.cadenceDays}d`);
  }
}
