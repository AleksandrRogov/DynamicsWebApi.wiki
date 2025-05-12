[dynamics-web-api](../wiki/v2-dynamics-web-api) / Query

# Interface: Query

## Extends

- [`SearchQueryBase`](../wiki/Interface.SearchQueryBase)

## Extended by

- [`Search`](../wiki/Interface.Search)

## Properties

### count?

> `optional` **count**: `boolean`

V2. Specify true to return the total record count; otherwise false. The default is false.

***

### entities?

> `optional` **entities**: `string` \| `string`[] \| [`SearchEntity`](../wiki/TypeAlias.SearchEntity)[]

Limits the scope of search to a subset of tables. The default set is configured by your administrator when Dataverse search is enabled.

#### Inherited from

[`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`entities`](../wiki/Interface.SearchQueryBase#entities)

***

### facets?

> `optional` **facets**: `string` \| `string`[]

Facets support the ability to drill down into data results after they've been retrieved.

***

### filter?

> `optional` **filter**: `string`

Limits the scope of the search results returned.

#### Inherited from

[`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`filter`](../wiki/Interface.SearchQueryBase#filter)

***

### options?

> `optional` **options**: `string` \| [`SearchOptions`](../wiki/TypeAlias.SearchOptions)

V2. Options are settings configured to search a search term.

***

### orderBy?

> `optional` **orderBy**: `string` \| `string`[]

A list of clauses where each clause consists of a column name followed by 'asc' (ascending, which is the default) or 'desc' (descending). This list specifies how to order the results in order of precedence.

***

### ~~returnTotalRecordCount?~~

> `optional` **returnTotalRecordCount**: `boolean`

V1. Specify true to return the total record count; otherwise false. The default is false.

#### Deprecated

Use "count".

***

### search

> **search**: `string`

The text to search with. It has a 100-character limit. For suggestions, min 3 characters in addition.

#### Inherited from

[`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`search`](../wiki/Interface.SearchQueryBase#search)

***

### ~~searchMode?~~

> `optional` **searchMode**: [`SearchMode`](../wiki/TypeAlias.SearchMode)

V1. Specifies whether any or all the search terms must be matched to count the document as a match. The default is 'any'.

#### Deprecated

Use "options.searchmode".

***

### ~~searchType?~~

> `optional` **searchType**: [`SearchType`](../wiki/TypeAlias.SearchType)

V1. The search type specifies the syntax of a search query. Using 'simple' selects simple query syntax and 'full' selects Lucene query syntax. The default is 'simple'.

#### Deprecated

Use "options.querytype".

***

### skip?

> `optional` **skip**: `number`

Specifies the number of search results to skip.

***

### top?

> `optional` **top**: `number`

Specifies the number of search results to retrieve. The default is 50, and the maximum value is 100.
