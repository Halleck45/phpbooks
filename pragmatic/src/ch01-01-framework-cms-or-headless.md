# Framework, CMS, or Headless: What Are You Actually Building?

Most briefs describe one of three kinds of project.

## "We need an application"

A booking system, an internal dashboard, a marketplace: something with custom logic. Use a framework: Laravel or Symfony gives you routing, a database layer, and a place to put your own logic, and you write what your app does.

**Choose a framework when most of the work is in the custom behavior**, and no off-the-shelf tool already does what the brief describes.

## "We need a site people can edit"

A marketing site, a blog, a documentation portal, most small business websites: non-technical people will add, edit, and reorganize the content after launch. Use a CMS: WordPress or TYPO3 gives you an editing interface, a content structure, and a plugin ecosystem, so you do not have to write an admin panel.

Reach for a CMS when the client's real request is "and then our marketing team should be able to update this themselves." Most content briefs imply it, even when they do not say it.

## "We need an API for something else to consume"

A mobile app, a separate front end, another team's service: another program will use your data, and you render no page on the server. This is called a headless project. With a tool like API Platform, you turn a data model into a documented API without writing every endpoint by hand.

Reach for a headless approach when you already know the consumer is a JavaScript front end, a mobile app, or another backend team.

## When the brief is both

Many projects combine two of these: a marketing site that also needs a booking system, an app that also needs an editable content section. Start from the kind of project that covers the most important part, and add the other capability afterward. A WordPress site with a custom plugin for the booking logic ships faster than a Laravel app that reimplements a content editor. A Laravel app with a `posts` table and a simple admin screen ships faster than custom booking logic wedged into WordPress hooks.

> **Under the hood:** Frameworks, CMSes, and API tools are built from the same language features (a router that matches a URL to code, an ORM that turns rows into objects). They differ in who is expected to use the result and how often the content changes without a deploy.
