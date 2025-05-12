[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchRequest

# Interface: ~~SearchRequest~~

## Deprecated

Use QueryRequest instead.

## Extends

- [`QueryRequest`](../wiki/Interface.QueryRequest)

## Properties

### ~~async?~~

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`async`](../wiki/Interface.QueryRequest#async)

***

### ~~headers?~~

> `optional` **headers**: [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`headers`](../wiki/Interface.QueryRequest#headers)

***

### ~~impersonate?~~

> `optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header.
A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`impersonate`](../wiki/Interface.QueryRequest#impersonate)

***

### ~~impersonateAAD?~~

> `optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`impersonateAAD`](../wiki/Interface.QueryRequest#impersonateaad)

***

### ~~inChangeSet?~~

> `optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only.
By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`inChangeSet`](../wiki/Interface.QueryRequest#inchangeset)

***

### ~~noCache?~~

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`noCache`](../wiki/Interface.QueryRequest#nocache)

***

### ~~query~~

> **query**: [`Query`](../wiki/Interface.Query)

Search query object

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`query`](../wiki/Interface.QueryRequest#query)

***

### ~~queryParams?~~

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`queryParams`](../wiki/Interface.QueryRequest#queryparams)

***

### ~~signal?~~

> `optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`signal`](../wiki/Interface.QueryRequest#signal)

***

### ~~tag?~~

> `optional` **tag**: `string`

Use this parameter to include a shared variable value that is accessible within a plug-in.

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`tag`](../wiki/Interface.QueryRequest#tag)

***

### ~~timeout?~~

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`timeout`](../wiki/Interface.QueryRequest#timeout)

***

### ~~token?~~

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`QueryRequest`](../wiki/Interface.QueryRequest).[`token`](../wiki/Interface.QueryRequest#token)
