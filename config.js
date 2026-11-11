module.exports = {
  configValidationError: true,
  endpoint: "https://git.mishracloud.com/api/v1",
  gitAuthor: "Renovate Bot <renovate-bot@mishracloud.com>",
  reviewers: ["pranavmishra90", "mira-mishracloud"],
  platform: "forgejo",
  autodiscover: true,
  autodiscoverNamespaces: ["mishracloud"],
  optimizeForDisabled: true,

  onboarding: true,
  onboardingAutoCloseAge: 100,
  onboardingConfigFileName: ".renovaterc.json",
  onboardingRebaseCheckbox: true,
  token: process.env.RENOVATE_TOKEN,
  dependencyDashboard: true,

  ignoreTests: false,
  packageRules: [
    {
      description: "Non-major updates",
      matchUpdateTypes: ["minor", "patch"],
      matchCurrentVersion: "!/^0/",
      automerge: false,
    },
    {
      description: "Docker updates",
      matchDatasources: ["docker"],
      matchUpdateTypes: ["minor", "patch"],
      automerge: false
    },
    {
      description: "Automerge pinning digests",
      matchDatasources: ["docker", "github-actions"],
      matchUpdateTypes: ["pin"],
      automerge: true
    },
    {
      description: "GitHub / Forgejo Actions updates",
      matchManagers: ["github-actions"],
      matchUpdateTypes: ["minor", "patch"],
      matchCurrentVersion: "!/^0/",
      automerge: false,
    },
  ],

  extends: [
    ":semanticCommits",
    ":semanticCommitTypeAll(ci)",

    ":dependencyDashboard",

    ":semanticPrefixFixDepsChoreOthers",
    ":ignoreModulesAndTests",

    "group:monorepos",
    "group:recommended",

    "mergeConfidence:age-confidence-badges",

    "replacements:all",
    "workarounds:all",

    "helpers:forgejoDigestChangelogs",
    "helpers:giteaDigestChangelogs",
    "helpers:githubDigestChangelogs",
    "helpers:gitlabDigestChangelogs",
    "helpers:goXPackagesChangelogLink",
    "helpers:goXPackagesNameLink",
    "helpers:renovateChangelog",

    "docker:pinDigests",
    "helpers:pinGitHubActionDigests",
    ":configMigration",
    ":pinDevDependencies",
    "abandonments:recommended",
    "security:minimumReleaseAgeNpm",
    ":maintainLockFilesWeekly",
  ],
};
