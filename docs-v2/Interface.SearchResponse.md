[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchResponse

# Interface: ~~SearchResponse\<TValue\>~~

## Deprecated

Use QueryResponse instead

## Extended by

- [`QueryResponse`](../wiki/Interface.QueryResponse)

## Type Parameters

### TValue

`TValue` = `any`

## Properties

### ~~facets~~

> **facets**: `any`

If facets were requested in the query, a dictionary of facet values.

#### Deprecated

Use "response.Facets" instead.

***

### ~~querycontext~~

> **querycontext**: `any`

This property is used for backend search. It's included for future feature releases and isn't currently used.

#### Deprecated

Use "response.QueryContext" instead.

***

### ~~totalrecordcount~~

> **totalrecordcount**: `number`

If "Count": true is included in the body of the request, the count of all documents that match the search, ignoring top and skip.

#### Deprecated

Use "response.Count" instead.

***

### ~~value~~

> **value**: `TValue`[]

A collection of matching records.

#### Deprecated

Use "response.Value" instead.
