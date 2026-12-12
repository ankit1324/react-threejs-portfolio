import { useState } from "react";
import { OSS_SURVEYED, UPSTREAM_PRS, UPSTREAM_REPOS } from "../../constants/openSource";
import { External, SectionTitle } from "./shared";
import "./opensource.css";

// A-200 is drawn as a submittals log. A pull request to someone else's project is a document sent
// to an outside reviewer (the maintainers), who stamps it APPROVED (merged) or keeps it UNDER REVIEW.

const DAY = 86400000;
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const two = (n) => String(n).padStart(2, "0");
const ymd = (iso) => iso.split("-").map(Number);
const dayOf = (iso) => {
  const [y, m, d] = ymd(iso);
  return Date.UTC(y, m - 1, d) / DAY;
};
// "2026-07-12" -> "12.07.2026", the date style used across the drawing set.
const dotted = (iso) => {
  const [y, m, d] = ymd(iso);
  return `${two(d)}.${two(m)}.${y}`;
};
const spoken = (iso) => {
  const [y, m, d] = ymd(iso);
  return `${d} ${MONTH_NAMES[m - 1]} ${y}`;
};
const pct = (value) => value.toFixed(2);
// 44938 -> "44.9K", 105168 -> "105K", 994 -> "994".
const kilo = (n) => {
  if (n >= 100000) return `${Math.round(n / 1000)}K`;
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
};
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const isMerged = (pr) => pr.status === "merged";

// The log: merged first, then in review, each oldest first, numbered in that order.
const PRS = [...UPSTREAM_PRS]
  .sort((a, b) => Number(isMerged(b)) - Number(isMerged(a)) || dayOf(a.date) - dayOf(b.date))
  .map((pr, index) => ({ ...pr, no: two(index + 1), project: UPSTREAM_REPOS[pr.repo] }));
const MERGED = PRS.filter(isMerged);
const OPEN = PRS.filter((pr) => !isMerged(pr));

// One plate per upstream repository: those with a merged pull request first, then by stars.
const REPOS = [
  ...PRS.reduce((byRepo, pr) => {
    const repo = byRepo.get(pr.repo) ?? { key: pr.repo, ...pr.project, merged: 0, open: 0 };
    repo[isMerged(pr) ? "merged" : "open"] += 1;
    return byRepo.set(pr.repo, repo);
  }, new Map()).values(),
].sort((a, b) => Number(b.merged > 0) - Number(a.merged > 0) || b.stars - a.stars);
const APPROVED_BY = REPOS.filter((repo) => repo.merged > 0);
const PENDING_AT = REPOS.filter((repo) => repo.merged === 0);
const UPSTREAM_STARS = APPROVED_BY.reduce((sum, repo) => sum + repo.stars, 0);
// Diff bars share one scale: the largest pull request fills its bar.
const MAX_LINES = Math.max(...PRS.map((pr) => pr.additions + pr.deletions));

// "JUL–AUG 2026" for a spread of dates, "29.10.2026" when they share one day.
const dateSpan = (prs) => {
  if (!prs.length) return "";
  const dates = prs.map((pr) => pr.date).sort();
  const first = dates[0];
  const last = dates[dates.length - 1];
  if (first === last) return dotted(first);
  const [fy, fm] = ymd(first);
  const [ly, lm] = ymd(last);
  if (fy !== ly) return `${MONTHS[fm - 1]} ${fy}–${MONTHS[lm - 1]} ${ly}`;
  return fm === lm ? `${MONTHS[fm - 1]} ${fy}` : `${MONTHS[fm - 1]}–${MONTHS[lm - 1]} ${fy}`;
};

const STATS = [
  { key: "approved", value: MERGED.length, word: "Approved", note: `MERGED · ${dateSpan(MERGED)}` },
  { key: "review", value: OPEN.length, word: "Under review", note: `OPENED ${dateSpan(OPEN)}` },
  {
    key: "stars",
    value: kilo(UPSTREAM_STARS),
    star: true,
    said: `${UPSTREAM_STARS.toLocaleString("en-US")} stars`,
    word: "Upstream stars",
    note: `${APPROVED_BY.length} PROJECTS THAT MERGED MY CODE`,
  },
];

// Lanes stack markers: a marker moves up when it would land within `gap` days of the last marker
// in a lane. Gap 1 stacks only same-day pull requests (wide axis); 4 and 7 suit narrower axes.
const LANE_GAPS = [1, 4, 7];
const lanesFor = (days, gap) => {
  const lastDay = [];
  return days.map((day) => {
    let lane = lastDay.findIndex((last) => day - last >= gap);
    if (lane === -1) lane = lastDay.length;
    lastDay[lane] = day;
    return lane;
  });
};

const buildTimeline = () => {
  const dated = [...PRS].sort((a, b) => dayOf(a.date) - dayOf(b.date));
  const days = dated.map((pr) => dayOf(pr.date));
  const [fy, fm] = ymd(dated[0].date);
  const [ly, lm] = ymd(dated[dated.length - 1].date);
  const [, sm, sy] = OSS_SURVEYED.split(".").map(Number);
  const start = Date.UTC(fy, fm - 1, 1) / DAY;
  // Runs up to the survey month, so the open pull requests show how long they have waited.
  const end = Math.max(Date.UTC(ly, lm, 1), Date.UTC(sy, sm - 1, 1)) / DAY;
  const at = (day) => ((day - start) / (end - start)) * 100;

  const months = [];
  for (let index = 0; Date.UTC(fy, fm - 1 + index, 1) / DAY < end; index += 1) {
    const from = Date.UTC(fy, fm - 1 + index, 1) / DAY;
    const to = Math.min(Date.UTC(fy, fm + index, 1) / DAY, end);
    months.push({ key: from, label: MONTHS[(fm - 1 + index) % 12], from: at(from), to: at(to) });
  }
  const lastMonth = new Date(Date.UTC(fy, fm - 1 + months.length - 1, 1));

  const lanes = LANE_GAPS.map((gap) => lanesFor(days, gap));
  const marks = dated.map((pr, index) => ({ ...pr, x: at(days[index]), lanes: lanes.map((set) => set[index]) }));

  // A dimension over each group: its span in days, or a plain label when it is a single day.
  const group = (prs, verb) => {
    if (!prs.length) return null;
    const groupDays = prs.map((pr) => dayOf(pr.date));
    const length = Math.max(...groupDays) - Math.min(...groupDays);
    return {
      key: verb,
      x1: at(Math.min(...groupDays)),
      x2: at(Math.max(...groupDays)),
      label: length ? `${prs.length} ${verb} · ${length} DAYS` : `${prs.length} ${verb}`,
      short: length ? `${length} DAYS` : `${prs.length} ${verb}`,
    };
  };
  const groups = [group(MERGED, "MERGED"), group(OPEN, "IN REVIEW")].filter(Boolean);

  const openDates = OPEN.map((pr) => pr.date).sort();
  const summary = [
    `Submittal timeline, ${MONTH_NAMES[fm - 1]} to ${MONTH_NAMES[lastMonth.getUTCMonth()]} ${lastMonth.getUTCFullYear()}.`,
    MERGED.length > 0 &&
      `${plural(MERGED.length, "pull request")} merged between ${spoken(MERGED[0].date)} and ${spoken(MERGED[MERGED.length - 1].date)}.`,
    OPEN.length > 0 &&
      `${plural(OPEN.length, "pull request")} opened ${
        openDates[0] === openDates[openDates.length - 1]
          ? `on ${spoken(openDates[0])}`
          : `between ${spoken(openDates[0])} and ${spoken(openDates[openDates.length - 1])}`
      }, still in review.`,
  ]
    .filter(Boolean)
    .join(" ");

  return {
    days: end - start,
    rows: Math.max(...lanes.flat()) + 1,
    months,
    marks,
    groups,
    // The open pull requests keep waiting to the end of the axis.
    wait: OPEN.length ? at(Math.max(...OPEN.map((pr) => dayOf(pr.date)))) : null,
    summary,
  };
};

const TIMELINE = buildTimeline();

const Star = ({ className = "" }) => (
  <svg className={`oss-star ${className}`} aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">
    <path d="M12 2.3l2.38 7.32h7.7l-6.23 4.53 2.38 7.33L12 16.95l-6.23 4.53 2.38-7.33-6.23-4.53h7.7z" />
  </svg>
);

// Upstream avatar printed in ink like the cover portrait; full colour on hover. The repository name
// is always visible next to it, so the image itself is decorative.
const Logo = ({ project, size, className = "" }) => {
  const [failed, setFailed] = useState(false);
  return (
    <span className={`oss-logo ${failed ? "is-missing" : ""} ${className}`} aria-hidden="true">
      {failed ? (
        <span className="oss-logo-initial display">{project.name.charAt(0)}</span>
      ) : (
        <img
          src={project.logo}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
};

// Dimension line with slashed ends and a centred label.
const Dim = ({ children, className = "" }) => (
  <span className={`oss-dim mono ${className}`}>
    <i />
    <span className="oss-dim-label">{children}</span>
    <i />
  </span>
);

const DetailTitle = ({ no, title, children }) => (
  <div className="oss-head">
    <span className="oss-head-no mono" aria-hidden="true">
      {no}
    </span>
    <h3 className="display">{title}</h3>
    <span className="oss-head-note mono caption">{children}</span>
  </div>
);

const Stats = () => (
  <ul className="oss-stats">
    {STATS.map((stat) => (
      <li key={stat.key} className={`oss-stat is-${stat.key}`}>
        <span className="oss-stat-num display" aria-hidden={stat.said ? "true" : undefined}>
          {stat.value}
          {stat.star && <Star />}
        </span>
        {stat.said && <span className="visually-hidden">{stat.said}</span>}
        <span className="oss-stat-word display">{stat.word}</span>
        <Dim>{stat.note}</Dim>
      </li>
    ))}
  </ul>
);

const Plate = ({ repo }) => {
  const approved = repo.merged > 0;
  const count = repo.merged + repo.open;
  return (
    <li className="oss-plate">
      <External href={`https://github.com/${repo.key}`} className="oss-plate-link">
        <span className="oss-disc">
          <Logo project={repo} size={160} />
          {count > 1 && (
            <span className="oss-count mono" aria-hidden="true">
              ×{count}
            </span>
          )}
          <span className="oss-mini-stamp display" aria-hidden="true">
            {approved ? "Approved" : "In review"}
          </span>
        </span>
        <span className="oss-plate-name mono">{repo.name}</span>
        <span className="oss-plate-stars mono" aria-hidden="true">
          <Star />
          {kilo(repo.stars)}
        </span>
        <span className="visually-hidden">
          {`: ${repo.stars.toLocaleString("en-US")} stars, ${
            approved
              ? `${plural(repo.merged, "pull request")} merged`
              : `${plural(repo.open, "pull request")} in review`
          } (opens in a new tab)`}
        </span>
      </External>
    </li>
  );
};

const Wall = () => (
  <div className="oss-block">
    <DetailTitle no="1" title="Approved by">
      {REPOS.length} UPSTREAM PROJECTS · ★ AS OF {OSS_SURVEYED}
    </DetailTitle>
    <div className="oss-wall">
      <div className="oss-band is-approved">
        <Dim>MERGED · {plural(APPROVED_BY.length, "PROJECT").toUpperCase()}</Dim>
        <ul className="oss-plates">
          {APPROVED_BY.map((repo) => (
            <Plate key={repo.key} repo={repo} />
          ))}
        </ul>
      </div>
      <p className="redline oss-redline">
        <span className="hand">fixes shipped upstream</span>
        <span className="hand oss-redline-arrow" aria-hidden="true">
          ↑
        </span>
      </p>
      {PENDING_AT.length > 0 && (
        <div className="oss-band is-pending" style={{ "--n": PENDING_AT.length }}>
          <Dim>IN REVIEW · {plural(PENDING_AT.length, "PROJECT").toUpperCase()}</Dim>
          <ul className="oss-plates">
            {PENDING_AT.map((repo) => (
              <Plate key={repo.key} repo={repo} />
            ))}
          </ul>
        </div>
      )}
    </div>
  </div>
);

const Timeline = () => (
  <div className="oss-block">
    <DetailTitle no="2" title="Submittal timeline">
      <span className="oss-key is-merged" aria-hidden="true" />
      MERGED
      <span className="oss-key is-review" aria-hidden="true" />
      IN REVIEW
    </DetailTitle>
    <figure
      className="oss-tl"
      role="img"
      aria-label={TIMELINE.summary}
      style={{ "--rows": TIMELINE.rows, "--days": TIMELINE.days }}
    >
      <div className="oss-tl-plot" aria-hidden="true">
        {TIMELINE.groups.map((group) =>
          group.x1 === group.x2 ? (
            <span key={group.key} className="oss-tl-pin mono" style={{ "--x": pct(group.x1) }}>
              {group.label}
            </span>
          ) : (
            <span
              key={group.key}
              className="oss-tl-span"
              style={{ "--x1": pct(group.x1), "--x2": pct(group.x2) }}
            >
              <Dim>
                <span className="oss-long">{group.label}</span>
                <span className="oss-short">{group.short}</span>
              </Dim>
            </span>
          ),
        )}
        {TIMELINE.wait != null && <span className="oss-tl-wait" style={{ "--x": pct(TIMELINE.wait) }} />}
        {TIMELINE.marks.map((mark) => (
          <span
            key={mark.url}
            className={`oss-tl-mark ${isMerged(mark) ? "is-merged" : "is-review"}`}
            title={`${mark.project.name} #${mark.number} · ${dotted(mark.date)}`}
            style={{
              "--x": pct(mark.x),
              "--l1": mark.lanes[0],
              "--l2": mark.lanes[1],
              "--l3": mark.lanes[2],
            }}
          />
        ))}
      </div>
      <div className="oss-tl-axis mono" aria-hidden="true">
        {TIMELINE.months.map((month) => (
          <span
            key={month.key}
            className="oss-tl-month"
            style={{ "--from": pct(month.from), "--to": pct(month.to) }}
          >
            {month.label}
          </span>
        ))}
      </div>
    </figure>
  </div>
);

const Submittal = ({ pr }) => {
  const merged = isMerged(pr);
  const share = (lines) => `${pct((lines / MAX_LINES) * 100)}%`;
  return (
    <li className="oss-sub">
      <External href={pr.url} className={`oss-card card ${merged ? "is-approved" : "is-pending"}`}>
        <span className="oss-card-head">
          <Logo project={pr.project} size={36} />
          <span className="oss-card-repo mono">
            <b>{pr.project.name}</b> <span className="oss-card-pr">#{pr.number}</span>
          </span>
          <span className="oss-card-no mono" aria-hidden="true">
            {pr.no}
          </span>
        </span>
        <span className="oss-card-title">{pr.title}</span>
        <span className="oss-diff" aria-hidden="true">
          <span className="oss-diff-fill">
            <span className="oss-diff-add" style={{ width: share(pr.additions) }} />
            {pr.deletions > 0 && <span className="oss-diff-del" style={{ width: share(pr.deletions) }} />}
          </span>
        </span>
        <span className="oss-card-foot">
          <span className="oss-diff-nums mono" aria-hidden="true">
            <b>+{pr.additions}</b>
            <span>−{pr.deletions}</span>
          </span>
          <span className="oss-stamp">
            <span className="oss-stamp-word display">{merged ? "Approved" : "Under review"}</span>
            <span className="oss-stamp-date mono">
              {merged ? "MERGED" : "OPENED"} {dotted(pr.date)}
            </span>
          </span>
        </span>
        <span className="visually-hidden">
          {`, ${plural(pr.additions, "line")} added, ${pr.deletions} removed (opens in a new tab)`}
        </span>
      </External>
    </li>
  );
};

const Submittals = () => (
  <div className="oss-block">
    <DetailTitle no="3" title="Submittals">
      <span className="oss-swatch is-add" aria-hidden="true" />
      ADDED
      <span className="oss-swatch is-del" aria-hidden="true" />
      REMOVED · ONE SCALE
    </DetailTitle>
    <ol className="oss-cards">
      {PRS.map((pr) => (
        <Submittal key={pr.url} pr={pr} />
      ))}
    </ol>
  </div>
);

const OpenSourceSheet = () => (
  <section id="open-source" className="sheet oss">
    <SectionTitle
      number="2"
      sheet="A-200"
      title="Open source"
      caption={`SUBMITTALS LOG · ${UPSTREAM_PRS.length} UPSTREAM PULL REQUESTS · SURVEYED ${OSS_SURVEYED}`}
    />
    <Stats />
    <Wall />
    <Timeline />
    <Submittals />
  </section>
);

export default OpenSourceSheet;
