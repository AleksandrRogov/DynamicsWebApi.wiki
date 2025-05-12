[dynamics-web-api](../wiki/v2-dynamics-web-api) / CountAllRequest

# Interface: CountAllRequest

## Extends

- [`CountRequest`](../wiki/Interface.CountRequest)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`async`](../wiki/Interface.CountRequest#async)

***

### collection

> **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Overrides

[`CountRequest`](../wiki/Interface.CountRequest).[`collection`](../wiki/Interface.CountRequest#collection)

***

### filter?

> `optional` **filter**: `string`

Use the $filter system query option to set criteria for which entities will be returned.

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`filter`](../wiki/Interface.CountRequest#filter)

***

### headers?

> `optional` **headers**: [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`headers`](../wiki/Interface.CountRequest#headers)

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header.
A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`impersonate`](../wiki/Interface.CountRequest#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`impersonateAAD`](../wiki/Interface.CountRequest#impersonateaad)

***

### inChangeSet?

> `optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only.
By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`inChangeSet`](../wiki/Interface.CountRequest#inchangeset)

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`noCache`](../wiki/Interface.CountRequest#nocache)

***

### queryParams?

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`queryParams`](../wiki/Interface.CountRequest#queryparams)

***

### select?

> `optional` **select**: `string`[]

An Array (of strings) representing the $select OData System Query Option to control which attributes will be returned.

***

### signal?

> `optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`signal`](../wiki/Interface.CountRequest#signal)

***

### tag?

> `optional` **tag**: `string`

Use this parameter to include a shared variable value that is accessible within a plug-in.

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`tag`](../wiki/Interface.CountRequest#tag)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`timeout`](../wiki/Interface.CountRequest#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`CountRequest`](../wiki/Interface.CountRequest).[`token`](../wiki/Interface.CountRequest#token)
