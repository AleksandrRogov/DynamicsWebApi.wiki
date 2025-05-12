[dynamics-web-api](../wiki/v2-dynamics-web-api) / DeleteRequest

# Interface: DeleteRequest

## Extends

- [`CRUDRequest`](../wiki/Interface.CRUDRequest)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`async`](../wiki/Interface.CRUDRequest#async)

***

### bypassCustomPluginExecution?

> `optional` **bypassCustomPluginExecution**: `boolean`

If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

***

### collection?

> `optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`collection`](../wiki/Interface.CRUDRequest#collection)

***

### contentId?

> `optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

***

### ~~fieldName?~~

> `optional` **fieldName**: `string`

Field name that needs to be cleared (for example File Field)

#### Deprecated

Use "property".

***

### headers?

> `optional` **headers**: [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`headers`](../wiki/Interface.CRUDRequest#headers)

***

### ifmatch?

> `optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header.
A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`impersonate`](../wiki/Interface.CRUDRequest#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`impersonateAAD`](../wiki/Interface.CRUDRequest#impersonateaad)

***

### inChangeSet?

> `optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only.
By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`inChangeSet`](../wiki/Interface.CRUDRequest#inchangeset)

***

### key?

> `optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`key`](../wiki/Interface.CRUDRequest#key)

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`noCache`](../wiki/Interface.CRUDRequest#nocache)

***

### property?

> `optional` **property**: `string`

Single property that needs to be cleared (including the File property)

***

### queryParams?

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`queryParams`](../wiki/Interface.CRUDRequest#queryparams)

***

### signal?

> `optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`signal`](../wiki/Interface.CRUDRequest#signal)

***

### tag?

> `optional` **tag**: `string`

Use this parameter to include a shared variable value that is accessible within a plug-in.

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`tag`](../wiki/Interface.CRUDRequest#tag)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`timeout`](../wiki/Interface.CRUDRequest#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`CRUDRequest`](../wiki/Interface.CRUDRequest).[`token`](../wiki/Interface.CRUDRequest#token)
