> AI agents: this is one page from PostHog's docs. Full index of Markdown docs for LLMs: https://posthog.com/llms.txt

# Upload source maps with CLI

Canonical URL: https://posthog.com/docs/error-tracking/upload-source-maps/cli

## On this page

- [AI wizard](#ai-wizard)
- [Manual setup](#manual-setup)
- [Install hog](#install-hog)
- [Authenticate](#authenticate)
- [Inject](#inject)
- [Upload](#upload)
- [Serve injected assets](#serve-injected-assets)
- [Verify source maps upload](#verify-source-maps-upload)

## AI wizard

Set up source map uploading automatically with our wizard by running this command in your project directory with your terminal (it also works for [LLM coding agents](https://posthog.com/blog/envoy-wizard-llm-agent.md) like Cursor and Bolt):

`npx @posthog/wizard upload-source-maps`

## Manual setup

## Install hog

Required

Install [hog](https://posthog.com/docs/cli.md), PostHog's CLI:

### macOS/Linux

```bash
curl -fsSL https://posthog.com/install.sh | sh
```

### Windows

```bash
# PowerShell. In WSL, use the macOS/Linux command
irm https://posthog.com/install.ps1 | iex
```

### Homebrew

```bash
brew install posthog/tap/hog
```

### npm

```bash
npm install -g hog
```

In GitHub Actions, install hog with the [`PostHog/setup-hog`](https://github.com/PostHog/setup-hog) action:

```yaml
- uses: PostHog/setup-hog@v1
```

## Authenticate

Required

## Your machine

Log in to PostHog. This opens your browser, where you approve the login:

```bash
hog auth login
```

If posthog-cli is already logged in on this machine, import that login instead:

```bash
hog auth migrate
```

## GitHub Actions, GitLab.com, and Depot CI

These CI providers can upload with the job's [OIDC token](https://posthog.com/docs/api/oidc.md), so you don't store a personal API key in CI.

1.  Logged in with `hog auth login`, run this once in the repository:

```bash
hog ci setup --scope error_tracking:write
```

2.  An organization admin approves the request in PostHog.
3.  Add the `host` and `projectId` that hog prints to `posthog.json`, and add the snippet it prints to the job.

In GitHub Actions, the job needs the `id-token: write` permission:

```yaml
jobs:
  build:
    permissions:
      id-token: write
      contents: read
    steps:
      - uses: actions/checkout@v4
      - uses: PostHog/setup-hog@v1
      # Your build steps
```

Remove any personal API key from the job. A key wins over the OIDC token.

## Other CI

Set these environment variables in the job:

| Environment variable | Description | Source |
| --- | --- | --- |
| `HOG_HOST` | The PostHog host to connect to, such as `https://eu.posthog.com` \[default: https://us.posthog.com\] | [Project settings](https://app.posthog.com/settings/project#variables) |
| `HOG_PROJECT_ID` | PostHog project ID | [Project settings](https://app.posthog.com/settings/project#variables) |
| `HOG_PERSONAL_API_KEY` | **Personal API key** with the `error_tracking:write` scope | [API key settings](https://app.posthog.com/settings/user-api-keys#variables) |

hog reads only the `HOG_*` names. The PostHog build plugins and upload scripts still pass the old `POSTHOG_CLI_*` names to hog for now, with a warning for each one. A `hog` command you run yourself needs the `HOG_*` names. The [migration guide](https://posthog.com/docs/cli/migrating.md#environment-variables) lists each rename.

If you already keep your project's configuration in a dotenv-style file, you can load the `HOG_*` variables from it with the `--dotenv-file` option instead of exporting them:

```bash
hog error-tracking upload ./path/to/assets --dotenv-file .env
```

## Inject

Required

Once you've built your application and have bundled assets, inject the context required by PostHog to associate the maps with the served code.

```bash
# Inject release and chunk metadata into sourcemaps
hog error-tracking inject ./path/to/assets
```

You can verify that the metadata has been injected by checking for the `//# chunkId=...` comment in the minified code.

## Upload

Required

You will then need to upload the modified assets to PostHog.

```bash
# Upload injected sourcemaps to their release
hog error-tracking upload ./path/to/assets --release-name my-app --release-version 1.2.3
```

hog creates or reuses the [release](https://posthog.com/docs/error-tracking/releases.md) for the detected or supplied release name and version. hog tries to detect the release name and version from Git and your CI provider, but you can set them explicitly with `--release-name` and `--release-version`. We recommend setting the release name, and letting hog detect the version, if your project is continuously deployed (the version will be the git commit hash at build time).

You can also pass `--build` to add a build number (e.g. `CFBundleVersion` on iOS, `versionCode` on Android) to the release version, as `<version>+<build>`. This is optional.

> **💡 Tip:** You can use the `--delete-after` option to clean up sourcemaps after uploading them. To inject and upload in one command, use `hog error-tracking process ./path/to/assets`.

## Serve injected assets

Required

You *must* serve the injected assets in deployed production app. The injected metadata is used during error capture to identify the correct source map to use.

If you serve a copy of the bundled assets as they were prior to running `hog error-tracking inject`, we won't be able to use the uploaded sourcemap to unminify or demangle your stack traces.

## Verify source maps upload

Checkpoint

Confirm that source maps are successfully uploaded to PostHog.[Check symbol sets in PostHog](https://app.posthog.com/error_tracking/configuration#selectedSetting=error-tracking-symbol-sets)
