# Shipping Search

"Can search find it even if I misspell it?" With `WHERE title LIKE '%query%'`, it cannot: you have no typo tolerance and no relevance ranking, and the database scans the whole table. **Do not build a search engine yourself: connect your data to an existing one.**

<img src="images/ch10-librarian.png" alt="A library counter. A person writes a request slip with a crossed-out squiggle on it. On the other side, a small elephant with reading glasses already holds out the right book, in front of a wall of card-catalog drawers" width="560">

- [Laravel: Scout With Meilisearch or Algolia ($)](ch10-01-laravel-scout-meilisearch.md): a search index kept in sync with your models, on a server you run or one you rent.
- [TYPO3: Solr and Elasticsearch Integration](ch10-02-typo3-solr-elasticsearch.md): search across thousands of pages, with their permissions and languages.
- [WordPress: Search Plugins and When to Reach for Elasticsearch](ch10-03-wordpress-search-plugins.md): what is built in, and the two plugins that replace it when it is not enough.
