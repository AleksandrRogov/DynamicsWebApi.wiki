[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchQueryBase

# Interface: SearchQueryBase

## Extended by

- [`Query`](../wiki/Interface.Query)
- [`Suggest`](../wiki/Interface.Suggest)
- [`Autocomplete`](../wiki/Interface.Autocomplete)

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="entities"></a> `entities?` | `string` \| `string`[] \| [`SearchEntity`](../wiki/TypeAlias.SearchEntity)[] | Limits the scope of search to a subset of tables. The default set is configured by your administrator when Dataverse search is enabled. |
| <a id="filter"></a> `filter?` | `string` | Limits the scope of the search results returned. |
| <a id="search"></a> `search` | `string` | The text to search with. It has a 100-character limit. For suggestions, min 3 characters in addition. |
