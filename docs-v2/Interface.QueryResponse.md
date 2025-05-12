[dynamics-web-api](../wiki/v2-dynamics-web-api) / QueryResponse

# Interface: ~~QueryResponse~~

## Deprecated

Use QueryResponse instead

## Extends

- [`SearchResponse`](../wiki/Interface.SearchResponse)\<[`SearchQueryResult`](../wiki/TypeAlias.SearchQueryResult)\>

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="odatacontext"></a> ~~`@odata.context`~~ | `string` | - | - |
| <a id="facets"></a> ~~`facets`~~ | `any` | If facets were requested in the query, a dictionary of facet values. **Deprecated** Use "response.Facets" instead. | [`SearchResponse`](../wiki/Interface.SearchResponse).[`facets`](../wiki/Interface.SearchResponse#facets) |
| <a id="querycontext"></a> ~~`querycontext`~~ | `any` | This property is used for backend search. It's included for future feature releases and isn't currently used. **Deprecated** Use "response.QueryContext" instead. | [`SearchResponse`](../wiki/Interface.SearchResponse).[`querycontext`](../wiki/Interface.SearchResponse#querycontext) |
| <a id="response"></a> ~~`response`~~ | `object` | Query response | - |
| `response.Count` | `number` | If "Count": true is included in the body of the request, the count of all documents that match the search, ignoring top and skip. | - |
| `response.Error` | `null` \| [`SearchErrorDetail`](../wiki/TypeAlias.SearchErrorDetail) | Provides error information from Azure Cognitive search. | - |
| `response.Facets` | `null` \| `Record`\<`string`, [`SearchFacetResult`](../wiki/TypeAlias.SearchFacetResult)[]\> | If facets were requested in the query, a dictionary of facet values. | - |
| `response.QueryContext` | `null` \| [`SearchQueryContext`](../wiki/TypeAlias.SearchQueryContext) | This property is used for backend search. It's included for future feature releases and isn't currently used. | - |
| `response.Value` | [`SearchQueryResult`](../wiki/TypeAlias.SearchQueryResult)[] | A collection of matching records. | - |
| <a id="totalrecordcount"></a> ~~`totalrecordcount`~~ | `number` | If "Count": true is included in the body of the request, the count of all documents that match the search, ignoring top and skip. **Deprecated** Use "response.Count" instead. | [`SearchResponse`](../wiki/Interface.SearchResponse).[`totalrecordcount`](../wiki/Interface.SearchResponse#totalrecordcount) |
| <a id="value"></a> ~~`value`~~ | [`SearchQueryResult`](../wiki/TypeAlias.SearchQueryResult)[] | A collection of matching records. **Deprecated** Use "response.Value" instead. | [`SearchResponse`](../wiki/Interface.SearchResponse).[`value`](../wiki/Interface.SearchResponse#value) |
