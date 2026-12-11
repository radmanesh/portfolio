> AI agents: this is one page from PostHog's docs. Full index of Markdown docs for LLMs: https://posthog.com/llms.txt

# Releases

Canonical URL: https://posthog.com/docs/error-tracking/releases

## On this page

- [Creating releases](#creating-releases)
- [Uploading artefacts](#uploading-artefacts)
- [Release context in error tracking](#release-context-in-error-tracking)
- [Source linking](#source-linking)

Releases describe a single deployment. They contain the artefacts you uploaded, the version that produced them, and any build metadata PostHog can infer. You should [upload sourcemaps](https://posthog.com/docs/error-tracking/upload-source-maps.md) and create a release for each deployment of your application.

Error tracking displays this release info over stack traces to help you track down the root cause of an issue, down to the commit and version that produced it.

![Error tracking releases](https://res.cloudinary.com/dmukukwp6/image/upload/w_1600,c_limit,q_auto,f_auto/release_light_d5955d3b5e.png)

## Creating releases

Release information is automatically created when you [upload sourcemaps](https://posthog.com/docs/error-tracking/upload-source-maps.md) using `hog error-tracking upload`. If you use frameworks with a PostHog package like [Next.js](https://posthog.com/docs/error-tracking/upload-source-maps/nextjs.md) or [Nuxt](https://posthog.com/docs/error-tracking/upload-source-maps/nuxt.md), this is handled for you.

The CLI finds or creates the release for the project and version it detects, and links the uploaded artefacts to it. You can specify `--release-name` and `--release-version` yourself; otherwise the CLI inspects Git and CI metadata (like the repo name and commit SHA) to choose sensible values. You can also pass `--build` to add a build number (e.g. `CFBundleVersion` on iOS, `versionCode` on Android) to the version, as `<version>+<build>`, so each build is a separate release. Artefacts are locked to their release once written, so they cannot move between releases later.

Python, Ruby, and PHP apps have no source maps to upload. For these, create the release when you deploy and give its ID to the app in the `POSTHOG_RELEASE_ID` environment variable. See the guides for [Python](https://posthog.com/docs/error-tracking/link-releases/python.md), [Ruby](https://posthog.com/docs/error-tracking/link-releases/ruby.md), and [PHP](https://posthog.com/docs/error-tracking/link-releases/php.md).

## Uploading artefacts

When you [upload sourcemaps](https://posthog.com/docs/error-tracking/upload-source-maps.md) using `hog error-tracking upload`, the artefacts are associated with a release if it was injected. You can then see release details on issues, link between stack traces and code files, and filter issues based on release information.

## Release context in error tracking

Other than a specific release version that you define, captured exceptions inherit the release information recorded during injection. PostHog attaches the release, project, and Git metadata to each exception captured as we capture it in our ingestion pipeline.

## Source linking

Releases enable source linking in stack traces. When you create a release with repository information, PostHog can link each stack frame to the exact file and line in your GitHub or GitLab repository.

To use source linking:

1.  Set up a [GitHub or GitLab integration](https://posthog.com/docs/error-tracking/integrations.md)
2.  Create a release that includes your repository and commit information
3.  PostHog automatically adds **View commit** buttons to stack traces

This makes it faster to investigate errors by jumping directly from the stack trace to your source code. Learn more about [stack traces](https://posthog.com/docs/error-tracking/stack-traces.md#source-linking).
