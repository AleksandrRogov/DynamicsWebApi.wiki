# Interface: Suggest

## Hierarchy

- [`SearchQueryBase`](../wiki/SearchQueryBase)

  ↳ **`Suggest`**

## Table of contents

### Properties

- [entities](../wiki/Suggest#entities)
- [filter](../wiki/Suggest#filter)
- [orderBy](../wiki/Suggest#orderby)
- [search](../wiki/Suggest#search)
- [top](../wiki/Suggest#top)
- [useFuzzy](../wiki/Suggest#usefuzzy)

## Properties

### entities

• `Optional` **entities**: `string`[]

The default table list searches across all Dataverse search–configured tables and columns. The default list is configured by your administrator when Dataverse search is enabled.

#### Inherited from

[SearchQueryBase](../wiki/SearchQueryBase).[entities](../wiki/SearchQueryBase#entities)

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

### search

• **search**: `string`

The search parameter value contains the term to be searched for and has a 100-character limit. For suggestions, min 3 characters in addition.

#### Inherited from

[SearchQueryBase](../wiki/SearchQueryBase).[search](../wiki/SearchQueryBase#search)

___

### top

• `Optional` **top**: `number`

Number of suggestions to retrieve. The default is 5.

___

### useFuzzy

• `Optional` **useFuzzy**: `boolean`

Use fuzzy search to aid with misspellings. The default is false.
