# TYPO3: Solr and Elasticsearch Integration

A large TYPO3 site (see [Structured Content at Enterprise Scale](ch03-02-typo3-structured-content.md)) may have thousands of pages in several languages, and editors expect search results to respect the same permissions and page tree as the rest of the site.

**The Solr extension indexes the page tree with its access restrictions, so that visitors only find pages they are allowed to see.**

```bash
composer require apache-solr-for-typo3/solr
```

```yaml
plugin.tx_solr {
  solr {
    host = solr.example.com
    port = 8983
    scheme = https
  }
  search {
    faceting = 1
    faceting.facets {
      contentType {
        field = type
      }
    }
  }
}
```

Faceted search, where visitors filter results by content type, department or date, needs only configuration once Solr is connected.

## When to reach for this

Enterprise TYPO3 sites where search correctness matters to the organisation: multilingual content, page permissions, faceted filtering.

## When it's the wrong fit

A smaller TYPO3 site where the built-in indexed search extension is enough. You do not need to run a separate Solr or Elasticsearch cluster yet.

> **Under the hood:** The Solr integration mirrors TYPO3's own permission model when indexing, storing which user groups can see each document alongside its content. With a generic search integration, check this point, or your search could show restricted content.
