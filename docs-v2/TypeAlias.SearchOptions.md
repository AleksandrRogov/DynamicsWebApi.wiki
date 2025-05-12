[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchOptions

# Type Alias: SearchOptions

> **SearchOptions** = `Record`\<`string`, `any`\> & `object`

## Type declaration

| Name | Type | Description |
| ------ | ------ | ------ |
| `bestEffortSearchEnabled?` | `boolean` | Enables intelligent query workflow to return probable set of results if no good matches are found for the search request terms. |
| `groupRankingEnabled?` | `boolean` | When specified as all the search terms must be matched in order to consider the document as a match. Setting its value to any defaults to matching any word in the search term. |
| `queryType?` | `"simple"` \| `"lucene"` | Values can be simple or lucene. |
| `searchMode?` | [`SearchMode`](../wiki/TypeAlias.SearchMode) | Enable ranking of results in the response optimized for display in search results pages where results are grouped by table. |
