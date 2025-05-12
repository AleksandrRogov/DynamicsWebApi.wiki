[dynamics-web-api](../wiki/v2-dynamics-web-api) / Search

# Interface: ~~Search~~

## Deprecated

Use Query instead

## Extends

- [`Query`](../wiki/Interface.Query)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="count"></a> ~~`count?`~~ | `boolean` | V2. Specify true to return the total record count; otherwise false. The default is false. | [`Query`](../wiki/Interface.Query).[`count`](../wiki/Interface.Query#count) |
| <a id="entities"></a> ~~`entities?`~~ | `string` \| `string`[] \| [`SearchEntity`](../wiki/TypeAlias.SearchEntity)[] | Limits the scope of search to a subset of tables. The default set is configured by your administrator when Dataverse search is enabled. | [`Query`](../wiki/Interface.Query).[`entities`](../wiki/Interface.Query#entities) |
| <a id="facets"></a> ~~`facets?`~~ | `string` \| `string`[] | Facets support the ability to drill down into data results after they've been retrieved. | [`Query`](../wiki/Interface.Query).[`facets`](../wiki/Interface.Query#facets) |
| <a id="filter"></a> ~~`filter?`~~ | `string` | Limits the scope of the search results returned. | [`Query`](../wiki/Interface.Query).[`filter`](../wiki/Interface.Query#filter) |
| <a id="options"></a> ~~`options?`~~ | `string` \| [`SearchOptions`](../wiki/TypeAlias.SearchOptions) | V2. Options are settings configured to search a search term. | [`Query`](../wiki/Interface.Query).[`options`](../wiki/Interface.Query#options) |
| <a id="orderby"></a> ~~`orderBy?`~~ | `string` \| `string`[] | A list of clauses where each clause consists of a column name followed by 'asc' (ascending, which is the default) or 'desc' (descending). This list specifies how to order the results in order of precedence. | [`Query`](../wiki/Interface.Query).[`orderBy`](../wiki/Interface.Query#orderby) |
| <a id="returntotalrecordcount"></a> ~~`returnTotalRecordCount?`~~ | `boolean` | V1. Specify true to return the total record count; otherwise false. The default is false. **Deprecated** Use "count". | [`Query`](../wiki/Interface.Query).[`returnTotalRecordCount`](../wiki/Interface.Query#returntotalrecordcount) |
| <a id="search"></a> ~~`search`~~ | `string` | The text to search with. It has a 100-character limit. For suggestions, min 3 characters in addition. | [`Query`](../wiki/Interface.Query).[`search`](../wiki/Interface.Query#search) |
| <a id="searchmode"></a> ~~`searchMode?`~~ | [`SearchMode`](../wiki/TypeAlias.SearchMode) | V1. Specifies whether any or all the search terms must be matched to count the document as a match. The default is 'any'. **Deprecated** Use "options.searchmode". | [`Query`](../wiki/Interface.Query).[`searchMode`](../wiki/Interface.Query#searchmode) |
| <a id="searchtype"></a> ~~`searchType?`~~ | [`SearchType`](../wiki/TypeAlias.SearchType) | V1. The search type specifies the syntax of a search query. Using 'simple' selects simple query syntax and 'full' selects Lucene query syntax. The default is 'simple'. **Deprecated** Use "options.querytype". | [`Query`](../wiki/Interface.Query).[`searchType`](../wiki/Interface.Query#searchtype) |
| <a id="skip"></a> ~~`skip?`~~ | `number` | Specifies the number of search results to skip. | [`Query`](../wiki/Interface.Query).[`skip`](../wiki/Interface.Query#skip) |
| <a id="top"></a> ~~`top?`~~ | `number` | Specifies the number of search results to retrieve. The default is 50, and the maximum value is 100. | [`Query`](../wiki/Interface.Query).[`top`](../wiki/Interface.Query#top) |
