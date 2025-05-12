[dynamics-web-api](../wiki/v2-dynamics-web-api) / QueryResponse

# Interface: ~~QueryResponse~~

## Deprecated

Use QueryResponse instead

## Extends

- [`SearchResponse`](../wiki/Interface.SearchResponse)\<[`SearchQueryResult`](../wiki/TypeAlias.SearchQueryResult)\>

## Properties

### ~~@odata.context~~

> **context**: `string`

***

### ~~facets~~

> **facets**: `any`

If facets were requested in the query, a dictionary of facet values.

#### Deprecated

Use "response.Facets" instead.

#### Inherited from

[`SearchResponse`](../wiki/Interface.SearchResponse).[`facets`](../wiki/Interface.SearchResponse#facets)

***

### ~~querycontext~~

> **querycontext**: `any`

This property is used for backend search. It's included for future feature releases and isn't currently used.

#### Deprecated

Use "response.QueryContext" instead.

#### Inherited from

[`SearchResponse`](../wiki/Interface.SearchResponse).[`querycontext`](../wiki/Interface.SearchResponse#querycontext)

***

### ~~response~~

> **response**: `object`

Query response

#### ~~Count~~

> **Count**: `number`

If "Count": true is included in the body of the request, the count of all documents that match the search, ignoring top and skip.

#### ~~Error~~

> **Error**: `null` \| [`SearchErrorDetail`](../wiki/TypeAlias.SearchErrorDetail)

Provides error information from Azure Cognitive search.

#### ~~Facets~~

> **Facets**: `null` \| `Record`\<`string`, [`SearchFacetResult`](../wiki/TypeAlias.SearchFacetResult)[]\>

If facets were requested in the query, a dictionary of facet values.

#### ~~QueryContext~~

> **QueryContext**: `null` \| [`SearchQueryContext`](../wiki/TypeAlias.SearchQueryContext)

This property is used for backend search. It's included for future feature releases and isn't currently used.

#### ~~Value~~

> **Value**: [`SearchQueryResult`](../wiki/TypeAlias.SearchQueryResult)[]

A collection of matching records.

***

### ~~totalrecordcount~~

> **totalrecordcount**: `number`

If "Count": true is included in the body of the request, the count of all documents that match the search, ignoring top and skip.

#### Deprecated

Use "response.Count" instead.

#### Inherited from

[`SearchResponse`](../wiki/Interface.SearchResponse).[`totalrecordcount`](../wiki/Interface.SearchResponse#totalrecordcount)

***

### ~~value~~

> **value**: [`SearchQueryResult`](../wiki/TypeAlias.SearchQueryResult)[]

A collection of matching records.

#### Deprecated

Use "response.Value" instead.

#### Inherited from

[`SearchResponse`](../wiki/Interface.SearchResponse).[`value`](../wiki/Interface.SearchResponse#value)
