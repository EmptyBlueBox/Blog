---
layout: '@/layouts/IndividualPage.astro'

title: 'Privacy Policy'
description: 'Effective date: 2025-06-01 (Last updated: 2026-12-01)'
language: 'en-US'
---

This page describes what lyt0112.com, the personal website of Yutong Liang, collects when you read or comment on it, where that data is stored, and how to have it removed. The site sets no cookies of its own.

## Visit Statistics

The site counts visits with a self-hosted instance of [Umami](https://umami.is/). For each page view, the tracker sends the page URL and title, the referring page, screen size, browser language, and user agent. Umami derives the browser, operating system, device type, and approximate location (country, region, and city) from the user agent and IP address, and does not store the IP address itself. It also records page load performance and JavaScript errors on the page. Requests from automated clients are kept and labeled as bots together with their user agent. Umami uses no cookies; it groups page views into visits with a hash that changes every month.

The site also runs Vercel Web Analytics and Speed Insights, which record page views and page load performance without cookies.

Each page shows a view count. It is an anonymous number per page, stored with the comments described below.

## Comments and Likes

Comments use a self-hosted [Waline](https://waline.js.org/) server. Name, email address, and website are optional. When you post a comment, the server stores the name, email address, and website you enter, the comment text, your IP address, and your user agent. The comment is shown with your name, website, avatar, browser, operating system, and an approximate region derived from your IP address. Your email address is not shown. The avatar is loaded from [Libravatar](https://www.libravatar.org/) using an MD5 hash of the email address, or from QQ when the name is a QQ number or the email address is a QQ address. New comments are checked for spam by [Akismet](https://akismet.com/), which receives the comment text, name, IP address, and page address. If you enter an email address, you receive an email when someone replies to your comment.

You can also register an account or sign in with a third-party account such as GitHub. The server then stores your email address, a hashed password, and the third-party account ID.

Likes on posts and comments are stored as anonymous counts.

Visit statistics, view counts, and comments are stored in a PostgreSQL database hosted by Supabase in the United States.

## Data Stored in Your Browser

The site uses your browser's local storage to remember your color theme, a cached copy of the site view total, and the repository details shown on GitHub cards. If you comment, it also remembers your name, email address, website, and sign-in state for your next comment, and the comments you liked. You can clear this data in your browser settings at any time.

## Hosting and Third Parties

Vercel serves the pages. Images, videos, and documents are served by Alibaba Cloud CDN in mainland China and by Amazon CloudFront elsewhere. These providers keep server logs, including IP addresses, under their own privacy policies. Posts with GitHub cards request repository details from the GitHub API in your browser, and the Links page loads avatars from the linked sites. Links to other sites lead to services with their own privacy policies.

## Removal and Contact

To have a comment or any other data about you removed, or to ask about this policy, email [lyt0112@outlook.com](mailto:lyt0112@outlook.com).

## Changes

This page is updated when the site's data practices change. The date at the top shows the latest revision.
