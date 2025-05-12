[dynamics-web-api](../wiki/v2-dynamics-web-api) / Query

# Interface: Query

## Extends

- [`SearchQueryBase`](../wiki/Interface.SearchQueryBase)

## Extended by

- [`Search`](../wiki/Interface.Search)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="count"></a> `count?` | `boolean` | V2. Specify true to return the total record count; otherwise false. The default is false. | - |
| <a id="entities"></a> `entities?` | `string` \| `string`[] \| [`SearchEntity`](../wiki/TypeAlias.SearchEntity)[] | Limits the scope of search to a subset of tables. The default set is configured by your administrator when Dataverse search is enabled. | [`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`entities`](../wiki/Interface.SearchQueryBase#entities) |
| <a id="facets"></a> `facets?` | `string` \| `string`[] | Facets support the ability to drill down into data results after they've been retrieved. | - |
| <a id="filter"></a> `filter?` | `string` | Limits the scope of the search results returned. | [`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`filter`](../wiki/Interface.SearchQueryBase#filter) |
| <a id="options"></a> `options?` | `string` \| [`SearchOptions`](../wiki/TypeAlias.SearchOptions) | V2. Options are settings configured to search a search term. | - |
| <a id="orderby"></a> `orderBy?` | `string` \| `string`[] | A list of clauses where each clause consists of a column name followed by 'asc' (ascending, which is the default) or 'desc' (descending). This list specifies how to order the results in order of precedence. | - |
| <a id="returntotalrecordcount"></a> ~~`returnTotalRecordCount?`~~ | `boolean` | V1. Specify true to return the total record count; otherwise false. The default is false. **Deprecated** Use "count". | - |
| <a id="search"></a> `search` | `string` | The text to search with. It has a 100-character limit. For suggestions, min 3 characters in addition. | [`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`search`](../wiki/Interface.SearchQueryBase#search) |
| <a id="searchmode"></a> ~~`searchMode?`~~ | [`SearchMode`](../wiki/TypeAlias.SearchMode) | V1. Specifies whether any or all the search terms must be matched to count the document as a match. The default is 'any'. **Deprecated** Use "options.searchmode". | - |
| <a id="searchtype"></a> ~~`searchType?`~~ | [`SearchType`](../wiki/TypeAlias.SearchType) | V1. The search type specifies the syntax of a search query. Using 'simple' selects simple query syntax and 'full' selects Lucene query syntax. The default is 'simple'. **Deprecated** Use "options.querytype". | - |
| <a id="skip"></a> `skip?` | `number` | Specifies the number of search results to skip. | - |
| <a id="top"></a> `top?` | `number` | Specifies the number of search results to retrieve. The default is 50, and the maximum value is 100. | - |
