import { previewSession } from "../storage.js";
import {
  Icon,
  Badge as StatusBadge,
  Progress,
  Accordion,
  Pagination,
  Button,
  Navigation,
  EmptyState,
  SearchField,
} from "../../kit/ui.jsx";
import React, { useState } from "react";
import { PreviewHeader } from "./preview.jsx";
import { revealOnEntry } from "../../kit/motion.js";
import { Action } from "../../kit/action.jsx";
import { Dropdown } from "../../kit/dropdown.jsx";

const names = ["Harbor League", "Summit League", "Grove League"];
const towns = [
  "Saltwick Reefside Gullhaven Driftbay Tiderun Westquay Covegate Breakwater Mistport Shellford Beaconreach Southsail Deepdock Seaglass Brinehill",
  "Frostpeak Highvale Skyfell Ridgeford Snowbridge Cloudpass Mountcrest Stonewatch Northpike Windspire Coldhaven Cragfield Greyledge Suncliff Ironpeak",
  "Oakmere Mossvale Cedarwick Thornbrook Birchwood Fernhill Meadowgate Elmreach Hazeldale Leaford Willowfall Pinehaven Rosethorn Brookvale Ashgrove",
];
const mascots =
  "Kestrels Foxes Owls Stags Wolves Badgers Falcons Bears Lynx Ravens Hawks Otters Swifts Bison Herons".split(
    " ",
  );
// Rotate fifteen clubs and a bye through a complete round robin.
function season(towns, index) {
  const teams = towns.split(" ").map((town, i) => ({
    name: town + " " + mascots[(i + index * 4) % 15],
    id: index * 15 + i,
    w: 0,
    d: 0,
    l: 0,
    gf: 0,
    ga: 0,
    form: [],
  }));
  const ring = [null, ...teams];
  let seed = 317 + index;
  function goals() {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((seed / 2147483647) ** 1.6 * 5);
  }
  for (let round = 0; round < 15; round++) {
    for (let i = 1; i < 8; i++) {
      const a = ring[i],
        b = ring[15 - i],
        x = goals(),
        y = goals();
      for (const [team, f, g] of [
        [a, x, y],
        [b, y, x],
      ]) {
        team.gf += f;
        team.ga += g;
        const result = f > g ? "w" : f === g ? "d" : "l";
        team[result]++;
        team.form.push(result.toUpperCase());
      }
    }
    ring.splice(1, 0, ring.pop());
  }
  return teams
    .map((t) => ({ ...t, pts: 3 * t.w + t.d, gd: t.gf - t.ga }))
    .sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf)
    .map((t, i) => ({ ...t, rank: i + 1, league: names[index] }));
}
const leagues = towns.map(season);
function Badge({ team }) {
  return (
    <span
      className="arena-badge"
      style={{ background: "hsl(" + team.id * 137 + " 46% 37%)" }}
    >
      {team.name
        .split(" ")
        .map((n) => n[0])
        .join("")}
    </span>
  );
}
export function Arena({ picker, report, home, toast }) {
  const [{ number, transition }, paginate] = useState({
      number: 1,
      transition: "",
    }),
    [page, go] = useState("Standing"),
    [league, select] = useState(names[0]),
    [query, search] = useState(""),
    [open, expand] = useState(null);
  const [follow, set] = useState(() => previewSession.read("club", null));
  React.useEffect(
    () =>
      previewSession.subscribe(() => set(previewSession.read("club", null))),
    [],
  );
  function track(id) {
    set(id);
    if (!previewSession.save("club", id))
      toast("Club preference kept in this tab only");
  }
  const team = leagues.flat().find((t) => t.id === follow);
  const table = leagues[names.indexOf(league)];
  const rows = table.filter((t) =>
    t.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const summary = (t) => t.w + " wins · " + t.d + " draws · " + t.l + " losses";
  return (
    <div className="drive arena forma-page">
      <PreviewHeader
        name="Arena"
        icon={<Icon name="lucide:trophy" size={21} />}
      >
        <Navigation
          label="Arena pages"
          values={["Clubs", "Standing", "Stats"]}
          value={page}
          onChange={(p) => {
            go(p);
            search("");
            paginate({ number: 1, transition: "" });
          }}
        />
        {home}
      </PreviewHeader>
      {page === "Clubs" ? (
        <section className="card my-team forma-fade">
          {team ? (
            <>
              <div className="row">
                <Badge team={team} />
                <h2>{team.name}</h2>
              </div>
              <p>
                {team.league} <StatusBadge>Rank {team.rank}</StatusBadge> ·{" "}
                {team.pts} points
              </p>
              <p>{summary(team)}</p>
              <Progress
                label="Win rate"
                value={team.w}
                max={team.w + team.l + team.d}
              />
              <div className="row wrap">
                <Button
                  variant="primary"
                  onClick={() => report(team.name, summary(team))}
                >
                  Club notes
                </Button>
                <Button onClick={() => track(null)}>Unfollow</Button>
              </div>
            </>
          ) : (
            <EmptyState
              title="Choose your club"
              icon={<Icon name="lucide:star" size={22} />}
              action={
                <Button variant="primary" onClick={() => go("Standing")}>
                  Browse teams
                </Button>
              }
            >
              Open a team in the standings to follow its season.
            </EmptyState>
          )}
        </section>
      ) : (
        <>
          <div className="arena-filter">
            <Dropdown
              label="League"
              variant={picker}
              values={names}
              value={league}
              onChange={(v) => {
                select(v);
                search("");
                paginate({ number: 1, transition: "" });
                expand(null);
              }}
            />
            <SearchField
              label="Search clubs"
              value={query}
              onChange={(next) => {
                search(next);
                paginate({ number: 1, transition: "" });
                expand(null);
              }}
            />
          </div>
          <small aria-live="polite">
            {query.trim()
              ? rows.length + " of " + table.length + " clubs in " + league
              : "Fictional season · 15 teams · 14 games each"}
          </small>
          {!rows.length ? (
            <EmptyState
              title="No matching clubs"
              icon={<Icon name="lucide:search" size={22} />}
              action={<Button onClick={() => search("")}>Clear search</Button>}
            >
              Search for another club in {league} or switch leagues.
            </EmptyState>
          ) : page === "Stats" ? (
            <div className="directory">
              {[
                ["Most goals", "gf"],
                ["Best defense", "ga"],
                ["Most wins", "w"],
                ["Goal difference", "gd"],
              ].map(([label, k]) => (
                <section
                  className="card league-stats"
                  key={k}
                  ref={revealOnEntry}
                >
                  <h3>{label}</h3>
                  {[...rows]
                    .sort((a, b) => (k === "ga" ? a[k] - b[k] : b[k] - a[k]))
                    .slice(0, 3)
                    .map((t) => (
                      <div key={t.id}>
                        <Badge team={t} />
                        <span>{t.name}</span>
                        <b>{t[k]}</b>
                      </div>
                    ))}
                </section>
              ))}
            </div>
          ) : (
            <section key={number} className={"card ranking " + transition}>
              <div className="arena-line column-labels">
                <span>#</span>
                <span>Club</span>
                {["W", "D", "L", "GD", "Form"].map((x) => (
                  <span key={x} className="detail-stat">
                    {x}
                  </span>
                ))}
                <span>Pts</span>
              </div>
              {rows.slice((number - 1) * 5, number * 5).map((t) => (
                <div
                  key={t.id}
                  className="club"
                  data-followed={t.id === follow}
                >
                  <Action
                    aria-label={t.name}
                    tooltip={"View " + t.name}
                    className="arena-line"
                    aria-expanded={open === t.id}
                    onClick={() => expand(open === t.id ? null : t.id)}
                  >
                    <span>{t.rank}</span>
                    <span className="club-name">
                      <Badge team={t} />
                      {t.name}
                      {follow === t.id && (
                        <Icon
                          name="lucide:star"
                          size={13}
                          filled
                          className="forma-confirm"
                        />
                      )}
                    </span>
                    {[t.w, t.d, t.l, t.gd].map((v, i) => (
                      <span className="detail-stat" key={i}>
                        {v}
                      </span>
                    ))}
                    <span className="detail-stat form-dots">
                      {t.form.slice(-5).map((r, i) => (
                        <i key={i} className={r}>
                          {r}
                        </i>
                      ))}
                    </span>
                    <b>{t.pts}</b>
                    <Icon
                      name="lucide:chevron-down"
                      size={15}
                      className="forma-chevron"
                    />
                  </Action>
                  {open === t.id && (
                    <div className="club-detail forma-focus">
                      <p>
                        {summary(t)} · {t.gf} scored · {t.ga} conceded
                      </p>
                      <div className="row wrap">
                        <Button
                          variant="primary"
                          onClick={() => track(follow === t.id ? null : t.id)}
                        >
                          {follow === t.id ? "Unfollow" : "Follow club"}
                        </Button>
                        <Button onClick={() => report(t.name, summary(t))}>
                          Club notes
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
          {page === "Standing" && rows.length > 0 && (
            <div className="standings-tools">
              {rows.length > 5 && (
                <Pagination
                  page={number}
                  total={Math.ceil(rows.length / 5)}
                  onChange={(n) => {
                    paginate({
                      number: n,
                      transition: n > number ? "forma-forward" : "forma-back",
                    });
                    expand(null);
                  }}
                />
              )}
              <Accordion
                items={[
                  {
                    title: "How are teams ranked?",
                    content:
                      "A win earns three points and a draw earns one. Goal difference breaks ties, followed by goals scored.",
                  },
                  {
                    title: "What does form show?",
                    content:
                      "The last five results run from oldest to newest. W means win, D means draw and L means loss. Select a team for its full season record.",
                  },
                ]}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
