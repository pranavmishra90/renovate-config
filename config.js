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

  autodiscoverFilter: ["!External/*"],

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

  reviewers: ["pranavmishra90", "mira-mishracloud"],

  dependencyDashboard: true,

  // ==========================================
  // Remaining packageRules and extends
  // ==========================================
  packageRules: [
    // 1. Automatically pin digests; automerge the pinning PR
    {
      groupName: "Pin dependency digests",
      description: "Automerge digest pinning",
      matchUpdateTypes: ["pinDigest"],
      automerge: true,
    },

    // 2. Automerge digest updates for Docker images only
    {
      groupName: "Docker digest updates",
      description: "Automerge Docker digest updates",
      matchDatasources: ["docker"],
      matchUpdateTypes: ["digest"],
      automerge: true,
    },

    // 3. All ordinary version updates require review
    {
      description:
        "Major, minor, patch, and replacement updates require review",
      matchUpdateTypes: ["major", "minor", "patch", "replacement"],
      automerge: false,
    },

    // 4. Only bump updates originating from pyproject.toml
    {
      groupName: "Python dependency bumps",
      description: "Python dependency bumps require review",
      matchUpdateTypes: ["bump"],
      matchFileNames: ["**/pyproject.toml"],
      automerge: false,
    },

    // 5. Automerge maintenance for the selected lockfiles only
    {
      description: "Automerge selected lockfile maintenance",
      matchUpdateTypes: ["lockFileMaintenance"],
      matchFileNames: ["**/uv.lock", "**/package-lock.json"],
      automerge: true,
      groupName: "Lockfile maintenance",
    },

    // 6. Group major updates together
    {
      groupName: "Major dependency updates",
      description: "Group major updates",
      matchUpdateTypes: ["major"],
    },

    // 7. Group minor and patch updates together
    {
      groupName: "Minor and patch dependency updates",
      description: "Group minor and patch updates",
      matchUpdateTypes: ["minor", "patch"],
    },

    // 8. Group replacement updates together
    {
      groupName: "Dependency replacements",
      description: "Group replacement updates",
      matchUpdateTypes: ["replacement"],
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
