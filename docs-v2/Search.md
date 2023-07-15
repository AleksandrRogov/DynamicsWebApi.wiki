# Interface: Search

## Hierarchy

- [`SearchQueryBase`](../wiki/SearchQueryBase)

  ↳ **`Search`**

## Table of contents

### Properties

- [entities](../wiki/Search#entities)
- [facets](../wiki/Search#facets)
- [filter](../wiki/Search#filter)
- [orderBy](../wiki/Search#orderby)
- [returnTotalRecordCount](../wiki/Search#returntotalrecordcount)
- [search](../wiki/Search#search)
- [searchMode](../wiki/Search#searchmode)
- [searchType](../wiki/Search#searchtype)
- [skip](../wiki/Search#skip)
- [top](../wiki/Search#top)

## Properties

### entities

• `Optional` **entities**: `string`[]

The default table list searches across all Dataverse search–configured tables and columns. The default list is configured by your administrator when Dataverse search is enabled.

#### Inherited from

[SearchQueryBase](../wiki/SearchQueryBase).[entities](../wiki/SearchQueryBase#entities)

___

### facets

• `Optional` **facets**: `string`[]

Facets support the ability to drill down into data results after they've been retrieved.

___

### filter

• `Optional` **filter**: `string`

Filters are applied while searching data and are specified in standard OData syntax.

#### Inherited from

[SearchQueryBase](../wiki/SearchQueryBase).[filter](../wiki/SearchQueryBase#filter)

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

[SearchQueryBase](../wiki/SearchQueryBase).[search](../wiki/SearchQueryBase#search)

___

### searchMode

• `Optional` **searchMode**: [`SearchMode`](../wiki/v2-Home#searchmode)

Specifies whether any or all the search terms must be matched to count the document as a match. The default is 'any'.

___

### searchType

• `Optional` **searchType**: [`SearchType`](../wiki/v2-Home#searchtype)

The search type specifies the syntax of a search query. Using 'simple' selects simple query syntax and 'full' selects Lucene query syntax. The default is 'simple'.

___

### skip

• `Optional` **skip**: `number`

Specifies the number of search results to skip.

___

### top

• `Optional` **top**: `number`

Specifies the number of search results to retrieve. The default is 50, and the maximum value is 100.
