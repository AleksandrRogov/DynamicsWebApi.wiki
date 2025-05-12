[dynamics-web-api](../wiki/v2-dynamics-web-api) / AutocompleteResponse

# Interface: AutocompleteResponse

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="odatacontext"></a> `@odata.context` | `string` | - |
| <a id="querycontext"></a> ~~`querycontext`~~ | `any` | This property is used for backend search. It's included for future feature releases and isn't currently used. **Deprecated** Use "response.QueryContext" instead. |
| <a id="response"></a> `response` | `object` | Autocomplete response. |
| `response.Error` | `null` \| [`SearchErrorDetail`](../wiki/TypeAlias.SearchErrorDetail) | Provides error information from Azure Cognitive search. |
| `response.QueryContext` | `null` \| [`SearchQueryContext`](../wiki/TypeAlias.SearchQueryContext) | This property is used for backend search. It's included for future feature releases and isn't currently used. |
| `response.Value` | `null` \| `string` | Autocomplete text result. |
| <a id="value"></a> ~~`value`~~ | `null` \| `string` | Autocomplete text result. **Deprecated** Use "response.Value" instead. |
