> AI agents: this is one page from PostHog's docs. Full index of Markdown docs for LLMs: https://posthog.com/llms.txt

# Link releases for Python

Canonical URL: https://posthog.com/docs/error-tracking/link-releases/python

## On this page

- [Update the SDK](#update-the-sdk)
- [Resolve the release in GitHub Actions](#resolve-the-release-in-github-actions)
- [Give the release ID to your app](#give-the-release-id-to-your-app)
- [Verify the release](#verify-the-release)
- [Without GitHub Actions](#without-github-actions)

Python apps run their source code directly, so there are no source maps to upload. Stack traces already show the right files and lines.

To link each exception to the [release](https://posthog.com/docs/error-tracking/releases.md) that produced it, create the release when you deploy and give its ID to your app. The [Python SDK](https://posthog.com/docs/error-tracking/installation/python.md) reads the ID from the `POSTHOG_RELEASE_ID` environment variable and sends it as `$release_id` on every event.

## Update the SDK

Required

Install [posthog-python 7.59.0](https://github.com/PostHog/posthog-python/releases/tag/posthog-v7.59.0) or later:

```bash
pip install --upgrade "posthog>=8,<9"
```

## Resolve the release in GitHub Actions

Required

Resolve the release in the workflow that deploys your app to production. Resolving creates the release if it doesn't exist yet, so skip it for pull requests, preview builds, and local development. When `POSTHOG_RELEASE_ID` isn't set, the SDK sends no release ID.

Add the `PostHog/resolve-release` action before the step that deploys your app:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      id-token: write # lets hog get an OIDC token for PostHog
      contents: read
    steps:
      - uses: actions/checkout@v6

      - name: Resolve PostHog release
        id: posthog-release
        uses: PostHog/resolve-release@v2
        with:
          hog-version: 1
          project-id: ${{ vars.POSTHOG_PROJECT_ID }}
          # For EU cloud:
          # host: https://eu.posthog.com

      - name: Deploy
        env:
          POSTHOG_RELEASE_ID: ${{ steps.posthog-release.outputs.release-id }}
        # Your deploy command. It must pass POSTHOG_RELEASE_ID to your app.
        run: ./deploy.sh
```

The action installs [hog](https://posthog.com/docs/cli.md), finds the release for this commit, or creates it, and puts its ID in the `release-id` output. hog logs in with the job's [OIDC token](https://posthog.com/docs/api/oidc.md), so you don't store a PostHog key in GitHub. Run `hog ci setup --scope error_tracking:write` once in the repository, and an organization admin approves it in PostHog. It names the release after the repository and uses the commit SHA as the version. If the same workflow also uploads source maps with that name and version, both steps use the same release.

| **Input** | **Required** | **Description** |
| --- | --- | --- |
| `hog-version` | Yes | The hog version to install, such as `1.0.0`, or `1` for the newest 1.x |
| `project-id` | No | PostHog project ID. Get it from your [project settings](https://app.posthog.com/settings/project#variables). Defaults to `projectId` in `posthog.json` |
| `host` | No | PostHog host URL. Defaults to `host` in `posthog.json`, then US cloud. For EU cloud, set it to `https://eu.posthog.com` |
| `release-name` | No | Release name. Defaults to the repository name |
| `release-version` | No | Release version. Defaults to the commit SHA |

To keep deploying when PostHog can't be reached, add `continue-on-error: true` and `timeout-minutes: 5` to the step. If the step fails, `release-id` is empty, and the SDK treats an empty `POSTHOG_RELEASE_ID` as unset.

See the [action's README](https://github.com/PostHog/resolve-release#readme) for all inputs and outputs, and for how to share one release across several jobs.

If you don't use GitHub Actions, see [without GitHub Actions](#without-github-actions).

## Give the release ID to your app

Required

Your deployed app must have `POSTHOG_RELEASE_ID` in its environment when it starts. The SDK reads it once, when you create the PostHog client.

Set it to the value of the `release-id` output, the same way you set your app's other environment variables.

## Verify the release

Checkpoint

Deploy the app and capture a test exception. Then open the issue in [error tracking](https://app.posthog.com/error_tracking).

The stack trace shows the release, with its version and commit. The exception's `$release_id` property has the same value as the `release-id` output of the workflow.

## Without GitHub Actions

If you deploy with another CI system or a script, resolve the release with [hog](https://posthog.com/docs/cli.md), the PostHog CLI. Run these commands in your production deploy, from a checkout of your repository:

```bash
curl -fsSL https://posthog.com/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"

# Set these from your CI secrets
export HOG_PERSONAL_API_KEY=<personal_api_key>
export HOG_PROJECT_ID=<project_id>
# For EU cloud:
# export HOG_HOST=https://eu.posthog.com

export POSTHOG_RELEASE_ID=$(hog error-tracking release -o text)
```

In GitHub Actions, GitLab.com, and Depot CI, hog can log in with the job's [OIDC token](https://posthog.com/docs/api/oidc.md) instead of a personal API key. Run `hog ci setup --scope error_tracking:write` once in your repository, and leave out `HOG_PERSONAL_API_KEY`. In GitHub Actions, the job also needs the `id-token: write` permission.

The command prints only the release ID. It reads the repository name and commit from Git. To choose your own, add `--release-name` and `--release-version`.

Then give `POSTHOG_RELEASE_ID` to your deployed app, so that it is in the app's environment when the app starts.
