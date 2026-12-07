import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "vitest";

const root = resolve(import.meta.dirname, "../..");
const workflowDir = resolve(root, ".github/workflows");
const legacyCallers = [
  "package-code-mod-jest-to-vitest-publish.yml",
  "package-tests-ci.yml",
  "playground-pages.yml",
  "release-drafter.yml",
  "set-issue-dependencies.yml",
];

const expected = [
  "check-dist.yml",
  "ci_actionlint.yml",
  "ci_cli.yml",
  "ci_npm-cross-platform.yml",
  "ci_npm-package-lint.yml",
  "ci_package-lock.yml",
  "ci_playwright.yml",
  "ci_prettier.yml",
  "ci_storybook.yml",
  "history-cleanup.yml",
  "package-code-mod-jest-to-vitest-publish.yml",
  "package-tests-ci.yml",
  "pages.yml",
  "playground-pages.yml",
  "publish-npm.yml",
  "release-backfill-assets.yml",
  "release-drafter-on-pr-merge.yml",
  "release-drafter.yml",
  "release-finalize-staged.yml",
  "release-package-assets.yml",
  "release-package-draft-auto.yml",
  "release-prepare-pr.yml",
  "release-recovery-delete-tag.yml",
  "release-recovery-manage-tag.yml",
  "release-recovery-reset.yml",
  "release-recovery-restore.yml",
  "set-issue-dependencies.yml",
  "sync-workflow-packages.yml",
  "upgrade-dependencies.yml",
];

test("only known dev-toolkit and synchronized workflow callers live locally", () => {
  const actual = readdirSync(workflowDir)
    .filter((file) => /\.ya?ml$/.test(file))
    .sort();
  assert.deepEqual(actual, [...expected].sort());
});

test("local callers use the expected reusable-workflows ref", () => {
  for (const name of expected) {
    const yaml = readFileSync(resolve(workflowDir, name), "utf8");
    const uses = [
      ...yaml.matchAll(
        /^\s+uses:\s+(moyarich\/reusable-workflows\/\.github\/workflows\/\S+)/gm,
      ),
    ];
    assert.ok(uses.length > 0, `${name} must delegate to reusable-workflows`);
    for (const [, workflow] of uses) {
      assert.ok(
        workflow.endsWith(legacyCallers.includes(name) ? "@v0" : "@main"),
        `${name} has an unexpected reusable-workflows ref: ${workflow}`,
      );
    }
    assert.doesNotMatch(yaml, /uses:\s+\.\/\.github\/workflows\//);
  }
});
