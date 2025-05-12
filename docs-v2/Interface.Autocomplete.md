[dynamics-web-api](../wiki/v2-dynamics-web-api) / Autocomplete

# Interface: Autocomplete

## Extends

- [`SearchQueryBase`](../wiki/Interface.SearchQueryBase)

## Properties

### entities?

> `optional` **entities**: `string` \| `string`[] \| [`SearchEntity`](../wiki/TypeAlias.SearchEntity)[]

Limits the scope of search to a subset of tables. The default set is configured by your administrator when Dataverse search is enabled.

#### Inherited from

[`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`entities`](../wiki/Interface.SearchQueryBase#entities)

***

### filter?

> `optional` **filter**: `string`

Limits the scope of the search results returned.

#### Inherited from

[`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`filter`](../wiki/Interface.SearchQueryBase#filter)

***

### fuzzy?

> `optional` **fuzzy**: `boolean`

Use fuzzy search to aid with misspellings. The default is false.

***

### search

> **search**: `string`

The text to search with. It has a 100-character limit. For suggestions, min 3 characters in addition.

#### Inherited from

[`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`search`](../wiki/Interface.SearchQueryBase#search)

***

### ~~useFuzzy?~~

> `optional` **useFuzzy**: `boolean`

Use fuzzy search to aid with misspellings. The default is false.

#### Deprecated

Use "fuzzy".
