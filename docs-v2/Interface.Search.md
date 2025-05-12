[dynamics-web-api](../wiki/v2-dynamics-web-api) / Search

# Interface: ~~Search~~

## Deprecated

Use Query instead

## Extends

- [`Query`](../wiki/Interface.Query)

## Properties

### ~~count?~~

> `optional` **count**: `boolean`

V2. Specify true to return the total record count; otherwise false. The default is false.

#### Inherited from

[`Query`](../wiki/Interface.Query).[`count`](../wiki/Interface.Query#count)

***

### ~~entities?~~

> `optional` **entities**: `string` \| `string`[] \| [`SearchEntity`](../wiki/TypeAlias.SearchEntity)[]

Limits the scope of search to a subset of tables. The default set is configured by your administrator when Dataverse search is enabled.

#### Inherited from

[`Query`](../wiki/Interface.Query).[`entities`](../wiki/Interface.Query#entities)

***

### ~~facets?~~

> `optional` **facets**: `string` \| `string`[]

Facets support the ability to drill down into data results after they've been retrieved.

#### Inherited from

[`Query`](../wiki/Interface.Query).[`facets`](../wiki/Interface.Query#facets)

***

### ~~filter?~~

> `optional` **filter**: `string`

Limits the scope of the search results returned.

#### Inherited from

[`Query`](../wiki/Interface.Query).[`filter`](../wiki/Interface.Query#filter)

***

### ~~options?~~

> `optional` **options**: `string` \| [`SearchOptions`](../wiki/TypeAlias.SearchOptions)

V2. Options are settings configured to search a search term.

#### Inherited from

[`Query`](../wiki/Interface.Query).[`options`](../wiki/Interface.Query#options)

***

### ~~orderBy?~~

> `optional` **orderBy**: `string` \| `string`[]

A list of clauses where each clause consists of a column name followed by 'asc' (ascending, which is the default) or 'desc' (descending). This list specifies how to order the results in order of precedence.

#### Inherited from

[`Query`](../wiki/Interface.Query).[`orderBy`](../wiki/Interface.Query#orderby)

***

### ~~returnTotalRecordCount?~~

> `optional` **returnTotalRecordCount**: `boolean`

V1. Specify true to return the total record count; otherwise false. The default is false.

#### Deprecated

Use "count".

#### Inherited from

[`Query`](../wiki/Interface.Query).[`returnTotalRecordCount`](../wiki/Interface.Query#returntotalrecordcount)

***

### ~~search~~

> **search**: `string`

The text to search with. It has a 100-character limit. For suggestions, min 3 characters in addition.

#### Inherited from

[`Query`](../wiki/Interface.Query).[`search`](../wiki/Interface.Query#search)

***

### ~~searchMode?~~

> `optional` **searchMode**: [`SearchMode`](../wiki/TypeAlias.SearchMode)

V1. Specifies whether any or all the search terms must be matched to count the document as a match. The default is 'any'.

#### Deprecated

Use "options.searchmode".

#### Inherited from

[`Query`](../wiki/Interface.Query).[`searchMode`](../wiki/Interface.Query#searchmode)

***

### ~~searchType?~~

> `optional` **searchType**: [`SearchType`](../wiki/TypeAlias.SearchType)

V1. The search type specifies the syntax of a search query. Using 'simple' selects simple query syntax and 'full' selects Lucene query syntax. The default is 'simple'.

#### Deprecated

Use "options.querytype".

#### Inherited from

[`Query`](../wiki/Interface.Query).[`searchType`](../wiki/Interface.Query#searchtype)

***

### ~~skip?~~

> `optional` **skip**: `number`

Specifies the number of search results to skip.

#### Inherited from

[`Query`](../wiki/Interface.Query).[`skip`](../wiki/Interface.Query#skip)

***

### ~~top?~~

> `optional` **top**: `number`

Specifies the number of search results to retrieve. The default is 50, and the maximum value is 100.

#### Inherited from

[`Query`](../wiki/Interface.Query).[`top`](../wiki/Interface.Query#top)
