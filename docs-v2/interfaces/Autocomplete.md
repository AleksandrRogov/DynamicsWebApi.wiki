[dynamics-web-api](../v2-dynamics-web-api.md) / Autocomplete

# Interface: Autocomplete

## Hierarchy

- [`SearchQueryBase`](SearchQueryBase.md)

  ↳ **`Autocomplete`**

## Table of contents

### Properties

- [entities](Autocomplete.md#entities)
- [filter](Autocomplete.md#filter)
- [search](Autocomplete.md#search)
- [useFuzzy](Autocomplete.md#usefuzzy)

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

### search

• **search**: `string`

The search parameter value contains the term to be searched for and has a 100-character limit. For suggestions, min 3 characters in addition.

#### Inherited from

[SearchQueryBase](SearchQueryBase.md).[search](SearchQueryBase.md#search)

___

### useFuzzy

• `Optional` **useFuzzy**: `boolean`

Use fuzzy search to aid with misspellings. The default is false.
