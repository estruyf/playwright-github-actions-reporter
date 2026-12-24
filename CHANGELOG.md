# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

- Fixed the missing job summary when attachments are uploaded and a test never
  ran, for example after `maxFailures` stopped the run

## [1.14.1]

- [#19](https://github.com/estruyf/playwright-github-actions-reporter/issues/19):
  `githubStorage` stops the remaining uploads when a GitHub API request gets
  no response within `requestTimeout`, so a hanging API does not add a timeout
  per image to the job. Failed uploads count toward `maxUploads`, so it caps
  the time spent on uploads whatever goes wrong
  Implemented by [AndyLysenko](https://github.com/AndyLysenko)
- [#67](https://github.com/estruyf/playwright-github-actions-reporter/issues/67):
  Tests marked with `test.fail()` are now reported by their expected status.
  A test that fails as expected shows as `Pass`, and a test that passes
  unexpectedly shows as `Fail`, in line with Playwright

## [1.14.0]

- [#64](https://github.com/estruyf/playwright-github-actions-reporter/issues/64):
  Added the `skipSummaryWhenAllPassed` option to write no job summary when the
  run passed with no flaky tests. The step outputs, workflow annotations and
  pull request comment are still set
- [#19](https://github.com/estruyf/playwright-github-actions-reporter/issues/19):
  Added the `githubStorage` option to store image attachments in the git
  storage of the repository, so the summary shows them without external
  storage, also for private repositories. The refs include the date, so old
  ones can be deleted by name, and the log shows the remaining GitHub API rate
  limit
  Implemented by [AndyLysenko](https://github.com/AndyLysenko)
- [#19](https://github.com/estruyf/playwright-github-actions-reporter/issues/19):
  Added the `uploadAttachment` option to upload image attachments to your own
  storage, like AWS S3, and show them in the summary
  Implemented by [AndyLysenko](https://github.com/AndyLysenko)

## [1.13.0]

- [#32](https://github.com/estruyf/playwright-github-actions-reporter/issues/32):
  Added the `prComment` and `githubToken` options to add the test results as a
  comment on the pull request
- [#39](https://github.com/estruyf/playwright-github-actions-reporter/issues/39):
  Upgraded the `@playwright/test` dev dependency to v1.63. The peer dependency
  stays at `^1.42.1`, so no Playwright upgrade is needed on your side
- [#50](https://github.com/estruyf/playwright-github-actions-reporter/issues/50):
  Added a `Flaky` count to the summary header for tests that passed on a retry.
  Flaky tests are no longer counted as `Passed`, so the counts add up to
  `Total tests`.
  Implemented by [SpinachDigital](https://github.com/SpinachDigital)
- [#51](https://github.com/estruyf/playwright-github-actions-reporter/issues/51):
  Added the `showFailedOverview` and `failedOverviewLimit` options to show an
  overview of all failed tests at the top of the summary
- [#53](https://github.com/estruyf/playwright-github-actions-reporter/issues/53):
  Added the `showSlowestTests` option to show the slowest tests at the top of
  the summary
- [#41](https://github.com/estruyf/playwright-github-actions-reporter/issues/41):
  The error column shows all errors of a test (e.g. every failed
  `expect.soft()`), the error cause, and a link to the failing line on GitHub.
  Added the `showErrorSnippet` option to show the code snippet of the error
- [#52](https://github.com/estruyf/playwright-github-actions-reporter/issues/52):
  Added the `errorFormat` and `maxErrorLength` options to show a short, one
  line version of each error
- [#42](https://github.com/estruyf/playwright-github-actions-reporter/issues/42):
  Annotations link to their source line on GitHub (Playwright 1.54 and newer).
  Annotations without a description no longer show `undefined`
- [#54](https://github.com/estruyf/playwright-github-actions-reporter/issues/54):
  Added the `excludeProjects` option to leave projects, like setup projects,
  out of the summary. An excluded project with a failed test is still shown
- [#56](https://github.com/estruyf/playwright-github-actions-reporter/issues/56):
  Added the `description` and `metadata` options to show custom context below
  the title of the summary and the pull request comment
- [#44](https://github.com/estruyf/playwright-github-actions-reporter/issues/44),
  [#24](https://github.com/estruyf/playwright-github-actions-reporter/issues/24):
  The summary and the failed step explain why a run failed, including global
  timeouts, interrupted runs and flaky tests with `failOnFlakyTests`
- [#43](https://github.com/estruyf/playwright-github-actions-reporter/issues/43):
  Errors outside of tests, like a failing global setup or worker teardown, are
  shown in the summary
- [#55](https://github.com/estruyf/playwright-github-actions-reporter/issues/55):
  The test result counts and the run status are set as step outputs
- [#45](https://github.com/estruyf/playwright-github-actions-reporter/issues/45):
  Sharded runs show the shard in the summary title, e.g. `Test results (shard
  2/4)`. Added a "Sharding" section to the README on merging the shard reports
- [#49](https://github.com/estruyf/playwright-github-actions-reporter/issues/49):
  Sharded runs get one pull request comment per shard. Added the `prCommentId`
  option to give each matrix job its own comment
- [#40](https://github.com/estruyf/playwright-github-actions-reporter/issues/40):
  The error shows the `test.step` or hook in which a test failed, e.g.
  `Failed at: Checkout › Add to cart (SKU 42)`
- [#58](https://github.com/estruyf/playwright-github-actions-reporter/issues/58):
  Added the `workflowAnnotations` option to add workflow annotations for failed
  and flaky tests
- The summary tables now use the full width of the page, so they no longer
  change width from table to table

## [1.12.0]

- [#35](https://github.com/estruyf/playwright-github-actions-reporter/issues/35):
  It should mark suite as skipped when all tests in suite are skipped. Implemented by [KotPawel](https://github.com/KotPawel)

## [1.11.0]

- [#33](https://github.com/estruyf/playwright-github-actions-reporter/issues/33):
Upgraded to `@actions/core` v3 (ESM-only) to resolve security vulnerabilities in
transitive dependencies

## [1.10.0]

- Added `showArtifactsLink` property which allows you to show a link to the
  artifacts section in the workflow overview
- [#19](https://github.com/estruyf/playwright-github-actions-reporter/issues/19):
  Added the ability to show image attachments in the summary 
- [#29](https://github.com/estruyf/playwright-github-actions-reporter/issues/29):
  New option to put annotations in table column instead of above the row. Thanks
  to [Josh Clifford ](https://github.com/jsclifford).

## [1.9.2]

-
[#20](https://github.com/estruyf/playwright-github-actions-reporter/issues/20):
Added `GitHubActionOptions` as export

## [1.9.1]

-
[#20](https://github.com/estruyf/playwright-github-actions-reporter/issues/20):
Add declaration file to the package

## [1.9.0]

-
[#17](https://github.com/estruyf/playwright-github-actions-reporter/issues/17):
Added the ability to define which types of test results should be shown in the
summary

## [1.8.0]

- Added `⏭️` icon for skipped tests
- Added flaky test support

## [1.7.0]

-
[#14](https://github.com/estruyf/playwright-github-actions-reporter/issues/14):
Added the `quiet` option to disable console logging + `stdErr` output support

## [1.6.0]

-
[#10](https://github.com/estruyf/playwright-github-actions-reporter/issues/10):
Added support for test annotations, tags, and describe titles per test -
[#11](https://github.com/estruyf/playwright-github-actions-reporter/issues/11):
Added the ability to hide the header

## [1.5.1]

- [#8](https://github.com/estruyf/playwright-github-actions-reporter/issues/8):
  Fix for missing duration and status property

## [1.5.0]

- [#6](https://github.com/estruyf/playwright-github-actions-reporter/issues/6):
  Included logic to retrieve status from the test case when no results are
  available

## [1.4.0]

- Add total passed, failed, and skipped to the summary

## [1.3.0]

- Added warning test icon
- Added `skipped` status

## [1.2.0]

- Show console logging

## [1.1.0]

- Update test suite logic
- Added OS name
- Added browser/project name
- Added retries count
- Added `showError` option

## [1.0.0]

- Initial release
