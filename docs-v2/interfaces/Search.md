[dynamics-web-api](../v2-dynamics-web-api.md) / Search

# Interface: Search

## Hierarchy

- [`SearchQueryBase`](SearchQueryBase.md)

  ↳ **`Search`**

## Table of contents

### Properties

- [entities](Search.md#entities)
- [facets](Search.md#facets)
- [filter](Search.md#filter)
- [orderBy](Search.md#orderby)
- [returnTotalRecordCount](Search.md#returntotalrecordcount)
- [search](Search.md#search)
- [searchMode](Search.md#searchmode)
- [searchType](Search.md#searchtype)
- [skip](Search.md#skip)
- [top](Search.md#top)

## Properties

### entities

• `Optional` **entities**: `string`[]

The default table list searches across all Dataverse search–configured tables and columns. The default list is configured by your administrator when Dataverse search is enabled.

#### Inherited from

[SearchQueryBase](SearchQueryBase.md).[entities](SearchQueryBase.md#entities)

___

### facets

• `Optional` **facets**: `string`[]

Facets support the ability to drill down into data results after they've been retrieved.

___

### filter

• `Optional` **filter**: `string`

Filters are applied while searching data and are specified in standard OData syntax.

#### Inherited from

[SearchQueryBase](SearchQueryBase.md).[filter](SearchQueryBase.md#filter)

___

### orderBy

• `Optional` **orderBy**: `string`[]

A list of comma-separated clauses where each clause consists of a column name followed by 'asc' (ascending, which is the default) or 'desc' (descending). This list specifies how to order the results in order of precedence.

___

### returnTotalRecordCount

• `Optional` **returnTotalRecordCount**: `boolean`

Specify true to return the total record count; otherwise false. The default is false.

___

### search

• **search**: `string`

The search parameter value contains the term to be searched for and has a 100-character limit. For suggestions, min 3 characters in addition.

#### Inherited from

[SearchQueryBase](SearchQueryBase.md).[search](SearchQueryBase.md#search)

___

### searchMode

• `Optional` **searchMode**: [`SearchMode`](../v2-dynamics-web-api.md#searchmode)

Specifies whether any or all the search terms must be matched to count the document as a match. The default is 'any'.

___

### searchType

• `Optional` **searchType**: [`SearchType`](../v2-dynamics-web-api.md#searchtype)

The search type specifies the syntax of a search query. Using 'simple' selects simple query syntax and 'full' selects Lucene query syntax. The default is 'simple'.

___

### skip

• `Optional` **skip**: `number`

Specifies the number of search results to skip.

___

### top

• `Optional` **top**: `number`

Specifies the number of search results to retrieve. The default is 50, and the maximum value is 100.
