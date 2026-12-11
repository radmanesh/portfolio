> AI agents: this is one page from PostHog's docs. Full index of Markdown docs for LLMs: https://posthog.com/llms.txt

# Upload source maps for web

Canonical URL: https://posthog.com/docs/error-tracking/upload-source-maps/web

## On this page

- [AI wizard](#ai-wizard)
- [Manual setup](#manual-setup)
- [Install the PostHog CLI](#install-the-posthog-cli)
- [Authenticate the PostHog CLI](#authenticate-the-posthog-cli)
- [Output source maps for web](#output-source-maps-for-web)
- [Inject source map](#inject-source-map)
- [Verify source map injection](#verify-source-map-injection)
- [Upload source map](#upload-source-map)
- [Verify source maps upload](#verify-source-maps-upload)

## AI wizard

Set up source map uploading automatically with our wizard by running this command in your project directory with your terminal (it also works for [LLM coding agents](https://posthog.com/blog/envoy-wizard-llm-agent.md) like Cursor and Bolt):

`npx @posthog/wizard upload-source-maps`

## Manual setup

## Install the PostHog CLI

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

## Authenticate the PostHog CLI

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

## Output source maps for web

Required

If you serve minified bundles in production, PostHog requires source maps to generate accurate stack traces. Here are instructions to enable source map generation for popular build tools:

| Build Tool | Documentation |
| --- | --- |
| Vite | [Source Map Configuration](https://v3.vitejs.dev/config/build-options.html#build-sourcemap) |
| webpack | [Source Map Configuration](https://webpack.js.org/configuration/devtool/) |
| Rollup | [Source Map Options](https://rollupjs.org/configuration-options/#output-sourcemap) |

For other build tools, consult their documentation to enable source maps.

## Inject source map

Required

*Your goal in this step: Add metadata to associate maps with your code.*

Once you've built your application and have bundled assets, inject the context required by PostHog to associate the maps with the served code.

```bash
# Inject release and chunk metadata into sourcemaps
hog error-tracking inject ./path/to/assets
```

## Verify source map injection

Checkpoint

*Confirm source map comments are present*

Confirm that the served files are injected with the correct source map comment in production in dev tools.

```javascript
//# chunkId=0197e6db-9a73-7b91-9e80-4e1b7158db5c
```

## Upload source map

Required

*Your goal in this step: Send the processed source maps to PostHog.*

You will then need to upload the modified assets to PostHog.

```bash
# Upload injected sourcemaps to their release
hog error-tracking upload ./path/to/assets --release-name my-app --release-version 1.2.3
```

hog creates or reuses the [release](https://posthog.com/docs/error-tracking/releases.md) for the detected or supplied release name and version. hog tries to detect the release name and version from Git and your CI provider, but you can set them explicitly with `--release-name` and `--release-version`. We recommend setting the release name, and letting hog detect the version, if your project is continuously deployed (the version will be the git commit hash at build time).

You can also pass `--build` to add a build number (e.g. `CFBundleVersion` on iOS, `versionCode` on Android) to the release version, as `<version>+<build>`. This is optional.

> **💡 Tip:** You can use the `--delete-after` option to clean up sourcemaps after uploading them. To inject and upload in one command, use `hog error-tracking process ./path/to/assets`.

#### Serve injected assets

You *must* serve the injected assets in deployed production app. The injected metadata is used during error capture to identify the correct source map to use. We suggest you upload source maps right after your production build in CI.

If you serve a copy of the bundled assets as they were prior to running `hog error-tracking inject`, we won't be able to use the uploaded sourcemap to unminify or demangle your stack traces.

## Verify source maps upload

Checkpoint

Confirm that source maps are successfully uploaded to PostHog.[Check symbol sets in PostHog](https://app.posthog.com/error_tracking/configuration#selectedSetting=error-tracking-symbol-sets)
