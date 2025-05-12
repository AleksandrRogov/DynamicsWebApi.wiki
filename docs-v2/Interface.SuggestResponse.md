[dynamics-web-api](../wiki/v2-dynamics-web-api) / SuggestResponse

# Interface: SuggestResponse\<TValueDocument\>

## Type Parameters

### TValueDocument

`TValueDocument` = `any`

## Properties

### @odata.context

> **context**: `string`

***

### ~~querycontext~~

> **querycontext**: `any`

Suggestions query context

#### Deprecated

Use "response.QueryContext" instead.

***

### response

> **response**: `object`

Suggestion response.

#### Error

> **Error**: `null` \| [`SearchErrorDetail`](../wiki/TypeAlias.SearchErrorDetail)

Provides error information from Azure Cognitive search.

#### QueryContext

> **QueryContext**: `null` \| [`SearchQueryContext`](../wiki/TypeAlias.SearchQueryContext)

The query context returned as part of response. This property is used for backend search.
It's included for future feature releases and isn't currently used.

#### Value

> **Value**: [`SuggestResponseValue`](../wiki/Interface.SuggestResponseValue)\<`TValueDocument`\>[]

A collection of matching records.

***

### ~~value~~

> **value**: [`SuggestResponseValue`](../wiki/Interface.SuggestResponseValue)\<`TValueDocument`\>[]

A collection of matching records.

#### Deprecated

Use "response.Value" instead.
