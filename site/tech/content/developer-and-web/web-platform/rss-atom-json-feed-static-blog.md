---
title: "RSS, Atom and JSON Feed for a static blog: which to publish and how to get them right"
description: "A practical guide to web feeds for a static, Markdown-in-repo blog: what RSS 2.0, Atom 1.0 and JSON Feed 1.1 each require, the correct content types, autodiscovery tags, dates, IDs and full-text content, how to validate them, and how to keep embeds and comments from slowing the page down."
slug: rss-atom-json-feed-static-blog
hub: tech
category: developer-and-web
subcategory: web-platform
tags: [rss, atom, json-feed, static-site, mdx, feeds, autodiscovery, web-platform, blogging]
type: supporting
tldr: "Publish at least one feed, and make it a good one. RSS 2.0 has the widest reader support, Atom 1.0 (RFC 4287) is the strictest XML format, and JSON Feed 1.1 is the easiest to generate and parse from JSON tools. Serve them as application/rss+xml, application/atom+xml and application/feed+json, add a link rel=alternate tag for each in the page head, give every item a permanent ID that never changes, use the right date format for each format, and include the full post as HTML with absolute URLs. A static site can build all three from the same post list at build time with no server."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://www.rssboard.org/rss-specification
  - https://datatracker.ietf.org/doc/html/rfc4287
  - https://www.jsonfeed.org/version/1.1/
  - https://validator.w3.org/feed/
  - https://www.rssboard.org/rss-autodiscovery
---

## In short

- **Feeds still matter.** Feed readers, newsletter tools, podcast apps, cross-posting scripts and search tools all read them. A feed is the cheapest way to let people follow a blog without an account.
- **Pick one format to do well, then add the others.** RSS 2.0 has the widest support. Atom 1.0 is the most precise XML format. JSON Feed 1.1 is the simplest to build.
- **Get the boring parts right.** Correct content type, a permanent ID for every item, valid dates, absolute links and the full post text.
- **Advertise them.** One `<link rel="alternate">` tag per feed in the page head lets browsers and readers find them.
- **A static site needs no server for this.** Build the feeds from the same post list that builds the pages.

This post is part of the developer and web category. The way the posts themselves are stored, as Markdown in a Git repository, is covered in [Git merge vs rebase](../git-and-github/git-merge-vs-rebase.md) and [Static JSON APIs on GitHub Pages](../hosting-and-deploy/static-json-apis-on-github-pages.md).

## Glossary

- **Feed**: a machine-readable list of recent posts, each with a title, link, date and content.
- **Feed reader**: an app that checks feeds for new items, such as a desktop reader or a self-hosted one on a home server.
- **Autodiscovery**: the convention where a page's HTML head points to its feeds, so a reader can find them from the page URL.
- **GUID or ID**: a string that identifies one item forever. Readers use it to decide whether an item is new.
- **MIME type or content type**: the label the server sends with a file, such as `application/atom+xml`.

## 1. The three formats side by side

| | RSS 2.0 | Atom 1.0 | JSON Feed 1.1 |
| --- | --- | --- | --- |
| Syntax | XML | XML | JSON |
| Specification | RSS Advisory Board | IETF RFC 4287 | jsonfeed.org |
| Content type | `application/rss+xml` | `application/atom+xml` | `application/feed+json` |
| Required at feed level | `title`, `link`, `description` | `id`, `title`, `updated` | `version`, `title`, `items` |
| Required per item | `title` or `description` | `id`, `title`, `updated` | `id` |
| Date format | RFC 822, for example `Fri, 11 Dec 2026 09:00:00 +0530` | RFC 3339, for example `2026-12-11T09:00:00+05:30` | RFC 3339 |
| Full HTML content | `description` (escaped) or `content:encoded` extension | `content type="html"` | `content_html` |
| Reader support | Widest | Very wide | Good in modern readers |

Every serious reader handles RSS and Atom. Most modern readers also handle JSON Feed. If you publish only one, RSS 2.0 is the safe choice. If you care about precise, validated metadata, Atom is cleaner. Publishing all three from one build costs almost nothing.

## 2. A minimal valid feed in each format

### RSS 2.0

```xml
<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Example tech blog</title>
    <link>https://example.org/blog/</link>
    <description>Guides on devices, privacy and the web.</description>
    <atom:link href="https://example.org/blog/rss.xml" rel="self" type="application/rss+xml" />
    <item>
      <title>RSS, Atom and JSON Feed for a static blog</title>
      <link>https://example.org/blog/rss-atom-json-feed-static-blog/</link>
      <guid isPermaLink="true">https://example.org/blog/rss-atom-json-feed-static-blog/</guid>
      <pubDate>Fri, 11 Dec 2026 09:00:00 +0530</pubDate>
      <description>&lt;p&gt;Full post HTML, escaped.&lt;/p&gt;</description>
    </item>
  </channel>
</rss>
```

The `atom:link rel="self"` line is not required by RSS, but feed validators recommend it, and it tells readers the canonical feed address.

### Atom 1.0

```xml
<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>https://example.org/blog/</id>
  <title>Example tech blog</title>
  <updated>2026-12-11T09:00:00+05:30</updated>
  <link rel="self" href="https://example.org/blog/atom.xml" />
  <link rel="alternate" href="https://example.org/blog/" />
  <author><name>Example Author</name></author>
  <entry>
    <id>https://example.org/blog/rss-atom-json-feed-static-blog/</id>
    <title>RSS, Atom and JSON Feed for a static blog</title>
    <updated>2026-12-11T09:00:00+05:30</updated>
    <link rel="alternate" href="https://example.org/blog/rss-atom-json-feed-static-blog/" />
    <content type="html">&lt;p&gt;Full post HTML, escaped.&lt;/p&gt;</content>
  </entry>
</feed>
```

Atom requires an author at the feed level or on every entry. Most validator errors on new Atom feeds come from a missing author or a missing `updated`.

### JSON Feed 1.1

```json
{
  "version": "https://jsonfeed.org/version/1.1",
  "title": "Example tech blog",
  "home_page_url": "https://example.org/blog/",
  "feed_url": "https://example.org/blog/feed.json",
  "language": "en",
  "authors": [{ "name": "Example Author" }],
  "items": [
    {
      "id": "https://example.org/blog/rss-atom-json-feed-static-blog/",
      "url": "https://example.org/blog/rss-atom-json-feed-static-blog/",
      "title": "RSS, Atom and JSON Feed for a static blog",
      "date_published": "2026-12-11T09:00:00+05:30",
      "content_html": "<p>Full post HTML.</p>"
    }
  ]
}
```

In JSON the HTML does not need XML escaping, only normal JSON string escaping. That is one reason JSON Feed is pleasant to generate.

[Format and validate a JSON Feed file on your device](https://oriz.in/dev-tools/json/)<!-- tool: dev-tools json label -->

## 3. The details that break feeds

### IDs must never change

A reader marks an item as new when it sees an ID it has not seen before. If you change the ID, every reader shows the old post again as new. Common causes:

- Moving from `http` to `https`, or changing domain, when the ID is the URL.
- Changing URL patterns, for example from `/posts/welcome/` to `/blog/welcome/`.
- Using a build timestamp or a random value as the ID.

The safest choice is the post URL at the time of first publishing, kept as a fixed value in the post's frontmatter if the URL may move later. Atom also allows a `tag:` URI, such as `tag:example.org,2026-12-11:rss-feeds`, which never depends on the URL.

### Dates in the right format

RSS wants RFC 822 dates. Atom and JSON Feed want RFC 3339. A feed that writes `2026-12-11` in RSS is invalid, and some readers will sort it wrongly. Always include a time zone offset. For Indian authors, `+05:30` is correct; writing `Z` (UTC) is also fine if the time is converted.

### Absolute URLs everywhere

Feed content is read outside your site. A relative link such as `/blog/other-post/` or an image at `/images/a.png` breaks in many readers. Rewrite all links and image sources in feed content to absolute URLs during the build.

### Full content or summaries

Full content is friendlier to readers and to people with low vision who use a reader's own font and contrast settings. Summaries push people to the site. If you choose summaries, make them real summaries, not the first 200 characters cut mid-word.

### Components and embeds

An MDX blog can drop components into posts: video embeds, code sandboxes, charts. Feed readers do not run your scripts. Render each component to plain HTML for the feed:

- A video embed becomes a thumbnail image with a link to the video.
- A code sandbox becomes a code block plus a link to the live example.
- A chart becomes its data table.
- A tool link becomes a normal link.

The same idea helps the page itself. Load third-party iframes, such as video players and comment widgets, only after a click. The page stays fast, and no third party gets a request until the reader asks for it.

## 4. Autodiscovery in the page head

Add one tag per feed to the head of every page, or at least the home page and post pages:

```html
<link rel="alternate" type="application/rss+xml" title="RSS" href="https://example.org/blog/rss.xml" />
<link rel="alternate" type="application/atom+xml" title="Atom" href="https://example.org/blog/atom.xml" />
<link rel="alternate" type="application/feed+json" title="JSON Feed" href="https://example.org/blog/feed.json" />
```

Many readers accept a site URL and find the feed from these tags. Also link the feeds visibly in the footer. Not everyone knows to paste a site address into a reader.

## 5. Serving feeds from static hosting

Static hosts decide the content type from the file extension. Check what yours sends:

```sh
curl -sI https://example.org/blog/atom.xml | grep -i content-type
```

If `.xml` files go out as `text/xml` or `application/xml`, most readers still cope. A `feed.json` sent as `application/json` also usually works. If your host supports a headers file, set the exact types:

```text
/blog/rss.xml
  Content-Type: application/rss+xml; charset=utf-8
/blog/atom.xml
  Content-Type: application/atom+xml; charset=utf-8
/blog/feed.json
  Content-Type: application/feed+json; charset=utf-8
```

Set a short cache time, such as an hour, so readers see new posts quickly without hammering the host.

## 6. Building feeds from Markdown in a repo

When every post lives as an `.mdx` or `.md` file in the repository, there is no database and no admin login. The build already reads every post's frontmatter to make the pages. Feeds are three more outputs from the same list:

1. Read all posts. Drop drafts and posts with a future date.
2. Sort by published date, newest first. Keep the latest 20 to 50 items.
3. Render each post body to HTML with components turned into plain HTML.
4. Rewrite relative links to absolute ones.
5. Write `rss.xml`, `atom.xml` and `feed.json`.

Use a maintained library for the XML so escaping is correct. Hand-built XML strings break the first time a title contains an ampersand.

> [!WARNING]
> **Escape titles and content**
>
> A title like "Q&A: routers & Wi-Fi" must appear as `Q&amp;A: routers &amp; Wi-Fi` in XML. One unescaped `&` makes the whole RSS or Atom file invalid, and many readers then show nothing at all.

## 7. Validate before you ship

- Run the RSS and Atom files through the W3C Feed Validation Service.
- Open the JSON Feed in a JSON validator and check it against the 1.1 field list.
- Subscribe in two different readers and confirm titles, dates, images and links.
- Change a post's title and rebuild. The reader should update the item, not show a duplicate.

Add a small test in continuous integration that parses each feed and checks that every item has an ID, a date and an absolute link. It catches most regressions.

## 8. Moving a blog without losing subscribers

Blogs move: a new domain, a new URL scheme, a merge of several blogs into one. Readers follow permanent redirects on the feed URL, so:

- Keep the old feed path alive as a 301 redirect to the new feed.
- Keep the old item IDs for posts that moved, so subscribers do not see them again as new.
- Redirect each old post URL to its new home, or to the post it was merged into.
- Post one short item in the old feed saying where the new feed is, before switching.

## India vs the world

Feeds are a global standard, so nothing here differs by country. One practical point for Indian readers: many people read on mobile data with patchy coverage. A feed with full text and small images lets them read offline in a reader app, which a heavy web page does not.

## Common questions

**Is RSS dead?**
No. Fewer people talk about it, but readers, podcast apps and many automation tools depend on feeds every day.

**Do I need all three formats?**
No. One good feed is enough. If your build makes it easy, publishing all three helps readers that prefer one format.

**Should the feed include every post?**
Usually the latest 20 to 50. Readers keep their own history. A huge feed slows every reader's check.

## Related

- [Static JSON APIs on GitHub Pages](../hosting-and-deploy/static-json-apis-on-github-pages.md)
- [JSON formatting and validation](../apis-and-data-formats/json-formatting-and-validation.md)
- [Small web apps on a home server: RSS, links and forms](../docker-and-homelab/home-server-small-web-apps-rss-links-forms.md)

## What changed from the old posts

This post merges the technical parts of two old welcome posts from the earlier blogs (`content/blog/welcome.mdx` and `content/blog/2026-06-22-hello-oriz/index.mdx`). Both described a Markdown-in-repo blog with RSS, Atom and JSON Feed outputs, MDX embeds and click-to-load comments. That material is rewritten and expanded here as a general guide. Their site-history parts (package counts, older domains and an old framework) were out of date and are not carried over; a current description of the site belongs on its about page.
