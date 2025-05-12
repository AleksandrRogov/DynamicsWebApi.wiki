[dynamics-web-api](../wiki/v2-dynamics-web-api) / Autocomplete

# Interface: Autocomplete

## Extends

- [`SearchQueryBase`](../wiki/Interface.SearchQueryBase)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="entities"></a> `entities?` | `string` \| `string`[] \| [`SearchEntity`](../wiki/TypeAlias.SearchEntity)[] | Limits the scope of search to a subset of tables. The default set is configured by your administrator when Dataverse search is enabled. | [`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`entities`](../wiki/Interface.SearchQueryBase#entities) |
| <a id="filter"></a> `filter?` | `string` | Limits the scope of the search results returned. | [`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`filter`](../wiki/Interface.SearchQueryBase#filter) |
| <a id="fuzzy"></a> `fuzzy?` | `boolean` | Use fuzzy search to aid with misspellings. The default is false. | - |
| <a id="search"></a> `search` | `string` | The text to search with. It has a 100-character limit. For suggestions, min 3 characters in addition. | [`SearchQueryBase`](../wiki/Interface.SearchQueryBase).[`search`](../wiki/Interface.SearchQueryBase#search) |
| <a id="usefuzzy"></a> ~~`useFuzzy?`~~ | `boolean` | Use fuzzy search to aid with misspellings. The default is false. **Deprecated** Use "fuzzy". | - |
