[dynamics-web-api](../wiki/v2-dynamics-web-api) / AutocompleteResponse

# Interface: AutocompleteResponse

## Properties

### @odata.context

> **context**: `string`

***

### ~~querycontext~~

> **querycontext**: `any`

This property is used for backend search. It's included for future feature releases and isn't currently used.

#### Deprecated

Use "response.QueryContext" instead.

***

### response

> **response**: `object`

Autocomplete response.

#### Error

> **Error**: `null` \| [`SearchErrorDetail`](../wiki/TypeAlias.SearchErrorDetail)

Provides error information from Azure Cognitive search.

#### QueryContext

> **QueryContext**: `null` \| [`SearchQueryContext`](../wiki/TypeAlias.SearchQueryContext)

This property is used for backend search. It's included for future feature releases and isn't currently used.

#### Value

> **Value**: `null` \| `string`

Autocomplete text result.

***

### ~~value~~

> **value**: `null` \| `string`

Autocomplete text result.

#### Deprecated

Use "response.Value" instead.
