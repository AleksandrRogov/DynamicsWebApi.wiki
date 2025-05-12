[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchResponse

# Interface: ~~SearchResponse\<TValue\>~~

## Deprecated

Use QueryResponse instead

## Extended by

- [`QueryResponse`](../wiki/Interface.QueryResponse)

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `TValue` | `any` |

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="facets"></a> ~~`facets`~~ | `any` | If facets were requested in the query, a dictionary of facet values. **Deprecated** Use "response.Facets" instead. |
| <a id="querycontext"></a> ~~`querycontext`~~ | `any` | This property is used for backend search. It's included for future feature releases and isn't currently used. **Deprecated** Use "response.QueryContext" instead. |
| <a id="totalrecordcount"></a> ~~`totalrecordcount`~~ | `number` | If "Count": true is included in the body of the request, the count of all documents that match the search, ignoring top and skip. **Deprecated** Use "response.Count" instead. |
| <a id="value"></a> ~~`value`~~ | `TValue`[] | A collection of matching records. **Deprecated** Use "response.Value" instead. |
