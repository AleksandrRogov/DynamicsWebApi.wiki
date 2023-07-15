[dynamics-web-api](../v2-dynamics-web-api.md) / Suggest

# Interface: Suggest

## Hierarchy

- [`SearchQueryBase`](SearchQueryBase.md)

  ↳ **`Suggest`**

## Table of contents

### Properties

- [entities](Suggest.md#entities)
- [filter](Suggest.md#filter)
- [orderBy](Suggest.md#orderby)
- [search](Suggest.md#search)
- [top](Suggest.md#top)
- [useFuzzy](Suggest.md#usefuzzy)

## Properties

### entities

• `Optional` **entities**: `string`[]

The default table list searches across all Dataverse search–configured tables and columns. The default list is configured by your administrator when Dataverse search is enabled.

#### Inherited from

[SearchQueryBase](SearchQueryBase.md).[entities](SearchQueryBase.md#entities)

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

### search

• **search**: `string`

The search parameter value contains the term to be searched for and has a 100-character limit. For suggestions, min 3 characters in addition.

#### Inherited from

[SearchQueryBase](SearchQueryBase.md).[search](SearchQueryBase.md#search)

___

### top

• `Optional` **top**: `number`

Number of suggestions to retrieve. The default is 5.

___

### useFuzzy

• `Optional` **useFuzzy**: `boolean`

Use fuzzy search to aid with misspellings. The default is false.
