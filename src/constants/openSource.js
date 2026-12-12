// Upstream open-source pull requests by github.com/ankit1324, collected from GitHub on 12 Dec 2026.
// Public repositories only. `stars` is the upstream repo's star count on that date, `logo` its owner's avatar.
// `date` is the merge date for merged PRs and the opening date for PRs still in review.

export const OSS_SURVEYED = "12.12.2026";

const avatar = (id) => `https://avatars.githubusercontent.com/u/${id}?v=4&s=160`;

export const UPSTREAM_REPOS = {
  "react-hook-form/react-hook-form": { name: "react-hook-form", stars: 44938, language: "TypeScript", logo: avatar(53986236), blurb: "Form state for React" },
  "floci-io/floci": { name: "floci", stars: 32493, language: "Java", logo: avatar(271436837), blurb: "Local AWS emulator" },
  "pinojs/pino": { name: "pino", stars: 18339, language: "JavaScript", logo: avatar(23048140), blurb: "Fast JSON logger" },
  "playcanvas/engine": { name: "PlayCanvas", stars: 17474, language: "JavaScript", logo: avatar(1030579), blurb: "WebGPU / WebGL engine" },
  "maplibre/maplibre-gl-js": { name: "MapLibre GL JS", stars: 12296, language: "TypeScript", logo: avatar(75709127), blurb: "Vector maps in the browser" },
  "nanostores/nanostores": { name: "nanostores", stars: 7798, language: "TypeScript", logo: avatar(85066968), blurb: "Tiny state manager" },
  "testcontainers/testcontainers-node": { name: "testcontainers-node", stars: 2665, language: "TypeScript", logo: avatar(13393021), blurb: "Throwaway test containers" },
  "floci-io/floci-az": { name: "floci-az", stars: 994, language: "Java", logo: avatar(271436837), blurb: "Local Azure emulator" },
  "floci-io/floci-gcp": { name: "floci-gcp", stars: 606, language: "Java", logo: avatar(271436837), blurb: "Local GCP emulator" },
};

export const UPSTREAM_PRS = [
  { repo: "react-hook-form/react-hook-form", number: 13594, status: "merged", date: "2026-07-12", additions: 58, deletions: 5, title: "setValue with shouldDirty marks a disabled form dirty" },
  { repo: "floci-io/floci", number: 1848, status: "merged", date: "2026-07-15", additions: 52, deletions: 0, title: "Reject duplicate key-pair names in ImportKeyPair" },
  { repo: "pinojs/pino", number: 2471, status: "merged", date: "2026-07-18", additions: 108, deletions: 0, title: "setBindings for the browser logger" },
  { repo: "floci-io/floci", number: 1932, status: "merged", date: "2026-07-30", additions: 78, deletions: 1, title: "DescribeKeyPairs returns NotFound for missing keys" },
  { repo: "floci-io/floci-gcp", number: 101, status: "merged", date: "2026-08-12", additions: 247, deletions: 34, title: "Enforce bucket CORS on preflight and object reads" },
  { repo: "nanostores/nanostores", number: 419, status: "merged", date: "2026-08-15", additions: 72, deletions: 2, title: "listenKeys compares deep paths on a whole-store set" },
  { repo: "floci-io/floci-az", number: 196, status: "merged", date: "2026-08-17", additions: 42, deletions: 0, title: "Accept function packages over 20 MB" },
  { repo: "playcanvas/engine", number: 9861, status: "review", date: "2026-10-29", additions: 572, deletions: 85, title: "Release anim targets when clips are removed" },
  { repo: "maplibre/maplibre-gl-js", number: 8916, status: "review", date: "2026-10-29", additions: 187, deletions: 10, title: "Terrain-draped layers finish setPaintProperty transitions" },
  { repo: "maplibre/maplibre-gl-js", number: 8917, status: "review", date: "2026-10-29", additions: 209, deletions: 7, title: "Zoom-dependent text-size labels stop overlapping" },
  { repo: "testcontainers/testcontainers-node", number: 1624, status: "review", date: "2026-10-29", additions: 246, deletions: 11, title: "Container reuse respects host config, network and files" },
  { repo: "testcontainers/testcontainers-node", number: 1625, status: "review", date: "2026-10-29", additions: 66, deletions: 31, title: "withBindMounts / withBuildArgs keep earlier values" },
].map((pr) => ({ ...pr, url: `https://github.com/${pr.repo}/pull/${pr.number}` }));
