module.exports = {
  configValidationError: true,
  // ==========================================
  // Renovate Configuration
  // ==========================================
  "timezone": "America/Chicago",

  "inheritConfig": true,
  "repositoryCache": "enabled",

  "suppressNotifications": ["prIgnoreNotification"],

  // ==========================================
  // Repository Discovery
  // ==========================================

  "autodiscover": true,
  "autodiscoverRepoSort": "updated",

  "autodiscoverFilter": ["!starred/*", "!*archived*"],

  "optimizeForDisabled": true,

  // ==========================================
  // Onboarding
  // ==========================================

  "onboarding": true,
  "onboardingAutoCloseAge": 100,
  "onboardingConfigFileName": ".renovaterc.json",
  "onboardingRebaseCheckbox": true,

  // ==========================================
  // PR Configuration
  // ==========================================
  "assignees": ["pranavmishra90"],
  "reviewers": [
      "pranavmishra90", 
      // "mira-mishracloud"
      ],

  "dependencyDashboard": true,

  "rebaseWhen": "behind-base-branch",
  "dockerfile": {
    "semanticCommitType": "build"
  },

  "platformAutomerge": true,

  // ==========================================
  // Remaining packageRules and extends
  // ==========================================

  "hostRules": [
    {
      "timeout": 10000
    }
  ],

  "lockFileMaintenance": {
    "enabled": true
  },

  "packageRules": [
    // 1. Automatically pin digests; automerge the pinning PR
    {
      "groupName": "Pin dependency digests",
      "description": "Automerge digest pinning",
      "groupSlug": "all-pin-digest",
      "matchUpdateTypes": ["pinDigest"],
      "automerge": true,
      "autoApprove": true,
      "ignoreTests": true

    },

    // 2. Automerge digest updates for Docker images only
    {
      "groupName": "Docker digest updates",
      "description": "Automerge Docker digest updates",
      "groupSlug": "all-docker-digest",
      "matchDatasources": ["docker"],
      "matchUpdateTypes": ["digest"],
      "automerge": true,
      "autoApprove": true,
      "ignoreTests": true
    },

    // 3. Major updates: separate PR group, manual merge
    {
      "description": "Major updates",
      "matchUpdateTypes": ["major"],
      "commitMessagePrefix": "feat(deps)!:",
      "addLabels": ["breaking"],
      "automerge": false
    },

    // 4. Patch and digest updates: combined PR group, manual merge
    {
      "groupName": "Patch and Digest dependency updates",
      "description": "Group patch and digest updates",
      "matchUpdateTypes": ["patch", "digest"],
      "minimumReleaseAge": "1 day",
      "automerge": false
    },

    // 5. Replacements: separate PR group, manual merge
    {
      "groupName": "Dependency replacements",
      "description": "Group replacement updates",
      "matchUpdateTypes": ["replacement"],
      "automerge": false
    },

    // 6. Python dependency bumps from pyproject.toml, manual merge
    {
      "groupName": "Python dependency bumps",
      "description": "Python dependency bumps require review",
      "matchUpdateTypes": ["bump"],
      "matchFileNames": ["**/pyproject.toml"],
      "automerge": false,
      "minimumReleaseAge": "2 days"
    },

    // 7. Automerge maintenance for selected lockfiles
    {
      "groupName": "Lockfile maintenance",
      "description": "Automerge selected lockfile maintenance",
      "matchUpdateTypes": ["lockFileMaintenance"],
      "matchFileNames": ["**/uv.lock", "**/package-lock.json"],
      "automerge": true,
      "autoApprove": true
    }
  ],

  "extends": [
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
    "security:minimumReleaseAgeNpm"
  ]
};
