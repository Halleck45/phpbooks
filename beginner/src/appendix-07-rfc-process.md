# G - How PHP Is Made (the RFC Process)

This appendix explains how features such as enums, `match`, and attributes were added to PHP.

To change the language, someone writes an RFC (Request for Comments), which is discussed on the `internals@lists.php.net` mailing list. Anyone can write one. The process, roughly:

1. Someone drafts an RFC describing a proposed change (new syntax, a new function, a change to existing behavior) with motivation and, usually, a working implementation to point at.
2. It's posted to the mailing list and discussed publicly, often for weeks, sometimes for months. Authors often change their RFC, or abandon it, after this discussion.
3. Once discussion settles, it goes to a vote among PHP's voting members: established core contributors, not the general public.
4. Most language-level RFCs need a two-thirds majority to pass. Some narrower changes need only a simple majority; the RFC process page specifies which threshold applies to which category of change.

You can read every RFC, with the result of its vote, at [wiki.php.net/rfc](https://wiki.php.net/rfc). Enums, `match`, attributes, and readonly properties each have one.

Read one if you want to know why a feature works the way it does.
