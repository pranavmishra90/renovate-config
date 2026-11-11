module.exports = {
  configValidationError: true,
  // ==========================================
  // Forgejo / Authentication
  // ==========================================

  endpoint: "https://git.mishracloud.com/api/v1",
  platform: "forgejo",
  token: process.env.RENOVATE_TOKEN,
  gitAuthor: "Renovate Bot <renovate-bot@mishracloud.com>",

  // ==========================================
  // Repository Discovery
  // ==========================================

  autodiscover: true,

  autodiscoverNamespaces: [
    "mishracloud",
    "pranavmishra90",
    "facsimilab",
    "DrPranavMishra",
  ],

  autodiscoverFilter: [
    "!External/*",
  ],

  optimizeForDisabled: true,

  // ==========================================
  // Onboarding
  // ==========================================

  onboarding: true,
  onboardingAutoCloseAge: 100,
  onboardingConfigFileName: ".renovaterc.json",
  onboardingRebaseCheckbox: true,

  // ==========================================
  // PR Configuration
  // ==========================================

  reviewers: [
    "pranavmishra90",
    "mira-mishracloud",
  ],

  dependencyDashboard: true,

  // ==========================================
  // Remaining packageRules and extends
  // ==========================================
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