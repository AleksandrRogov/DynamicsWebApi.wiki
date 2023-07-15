# Interface: Autocomplete

## Hierarchy

- [`SearchQueryBase`](../wiki/SearchQueryBase)

  ↳ **`Autocomplete`**

## Table of contents

### Properties

- [entities](../wiki/Autocomplete#entities)
- [filter](../wiki/Autocomplete#filter)
- [search](../wiki/Autocomplete#search)
- [useFuzzy](../wiki/Autocomplete#usefuzzy)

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

### search

• **search**: `string`

The search parameter value contains the term to be searched for and has a 100-character limit. For suggestions, min 3 characters in addition.

#### Inherited from

[SearchQueryBase](../wiki/SearchQueryBase).[search](../wiki/SearchQueryBase#search)

___

### useFuzzy

• `Optional` **useFuzzy**: `boolean`

Use fuzzy search to aid with misspellings. The default is false.
