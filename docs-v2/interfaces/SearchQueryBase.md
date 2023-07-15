[dynamics-web-api](../v2-dynamics-web-api.md) / SearchQueryBase

# Interface: SearchQueryBase

## Hierarchy

- **`SearchQueryBase`**

  ↳ [`Search`](Search.md)

  ↳ [`Suggest`](Suggest.md)

  ↳ [`Autocomplete`](Autocomplete.md)

## Table of contents

### Properties

- [entities](SearchQueryBase.md#entities)
- [filter](SearchQueryBase.md#filter)
- [search](SearchQueryBase.md#search)

## Properties

### entities

• `Optional` **entities**: `string`[]

The default table list searches across all Dataverse search–configured tables and columns. The default list is configured by your administrator when Dataverse search is enabled.

___

### filter

• `Optional` **filter**: `string`

Filters are applied while searching data and are specified in standard OData syntax.

___

### search

• **search**: `string`

The search parameter value contains the term to be searched for and has a 100-character limit. For suggestions, min 3 characters in addition.
