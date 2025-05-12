[dynamics-web-api](../wiki/v2-dynamics-web-api) / SuggestResponse

# Interface: SuggestResponse\<TValueDocument\>

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `TValueDocument` | `any` |

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="odatacontext"></a> `@odata.context` | `string` | - |
| <a id="querycontext"></a> ~~`querycontext`~~ | `any` | Suggestions query context **Deprecated** Use "response.QueryContext" instead. |
| <a id="response"></a> `response` | `object` | Suggestion response. |
| `response.Error` | `null` \| [`SearchErrorDetail`](../wiki/TypeAlias.SearchErrorDetail) | Provides error information from Azure Cognitive search. |
| `response.QueryContext` | `null` \| [`SearchQueryContext`](../wiki/TypeAlias.SearchQueryContext) | The query context returned as part of response. This property is used for backend search. It's included for future feature releases and isn't currently used. |
| `response.Value` | [`SuggestResponseValue`](../wiki/Interface.SuggestResponseValue)\<`TValueDocument`\>[] | A collection of matching records. |
| <a id="value"></a> ~~`value`~~ | [`SuggestResponseValue`](../wiki/Interface.SuggestResponseValue)\<`TValueDocument`\>[] | A collection of matching records. **Deprecated** Use "response.Value" instead. |
