import { PlainCard as Card, PlainCardContent as CardContent, PlainCardHeader as CardHeader, PlainCardTitle as CardTitle } from "@/components/plain-card";
import { MonthBars, type MonthCount } from "@/components/month-bars";
import type { SiteFacts } from "@/lib/facts";
import { GROUPS, GROUP_LABELS } from "@/lib/groups";

export type { MonthCount };

/** Sightings at a glance, all worked out from the MPC iNaturalist data (see lib/facts.ts). */
export function SiteStats({ facts, months }: { facts: SiteFacts; months: MonthCount[] }) {
  const maxGroup = Math.max(1, ...GROUPS.map((g) => facts.groupCounts[g]));
  const tile = (label: string, value: string | number) => (
    <div className="rounded-lg bg-muted p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  );
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sightings at a glance</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 text-sm">
        <div className="grid grid-cols-3 gap-3">
          {tile("Sightings", facts.totalSightings)}
          {tile("Species", facts.distinctSpecies)}
          {tile("Observers", facts.observers)}
        </div>

        {facts.totalSightings > 0 && (
          <>
            <div className="space-y-1.5">
              <p className="font-medium">What was seen</p>
              {GROUPS.map((g) => (
                <div key={g} className="grid grid-cols-[8.5rem_1fr_2rem] items-center gap-2 text-xs">
                  <span className="capitalize">{GROUP_LABELS[g]}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-muted">
                    <span className="block h-full rounded-full bg-primary" style={{ width: `${(100 * facts.groupCounts[g]) / maxGroup}%` }} />
                  </span>
                  <span className="text-right tabular-nums">{facts.groupCounts[g]}</span>
                </div>
              ))}
            </div>

            {facts.topSpecies.length > 0 && (
              <div className="space-y-1">
                <p className="font-medium">Most recorded</p>
                <ol className="space-y-0.5 text-xs">
                  {facts.topSpecies.map((s) => (
                    <li key={s.name} className="flex justify-between gap-2">
                      <span>{s.name}</span>
                      <span className="tabular-nums text-muted-foreground">{s.sightings}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="space-y-1">
              <p className="font-medium">Sightings by month</p>
              <MonthBars months={months} />
            </div>
          </>
        )}
        <p className="text-xs text-muted-foreground">
          From the MPC project on iNaturalist, {facts.from} to {facts.dataUpTo}
          {facts.latestSighting ? `. Latest sighting ${facts.latestSighting}` : ""}.
        </p>
      </CardContent>
    </Card>
  );
}
