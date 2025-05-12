[dynamics-web-api](../wiki/v2-dynamics-web-api) / BoundActionRequest

# Interface: BoundActionRequest\<TAction\>

## Extends

- [`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest)\<`TAction`\>.[`Request`](../wiki/Interface.Request)

## Type Parameters

### TAction

`TAction` = `any`

## Properties

### action?

> `optional` **action**: `TAction`

An object that represents a Dynamics 365 action.

#### Inherited from

[`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest).[`action`](../wiki/Interface.UnboundActionRequest#action)

***

### actionName

> **actionName**: `string`

A name of the Web API action.

#### Inherited from

[`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest).[`actionName`](../wiki/Interface.UnboundActionRequest#actionname)

***

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`Request`](../wiki/Interface.Request).[`async`](../wiki/Interface.Request#async)

***

### backgroundOperationCallbackUrl?

> `optional` **backgroundOperationCallbackUrl**: `string`

A callback URL when the background operation is completed.
Dataverse uses this URL to send a POST request.

#### Inherited from

[`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest).[`backgroundOperationCallbackUrl`](../wiki/Interface.UnboundActionRequest#backgroundoperationcallbackurl)

***

### collection?

> `optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`collection`](../wiki/Interface.Request#collection)

***

### headers?

> `optional` **headers**: [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`headers`](../wiki/Interface.Request#headers)

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header.
A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`impersonate`](../wiki/Interface.Request#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`impersonateAAD`](../wiki/Interface.Request#impersonateaad)

***

### inChangeSet?

> `optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only.
By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`inChangeSet`](../wiki/Interface.Request#inchangeset)

***

### key?

> `optional` **key**: `string`

A String representing the GUID value for the record.

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`noCache`](../wiki/Interface.Request#nocache)

***

### queryParams?

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

#### Inherited from

[`Request`](../wiki/Interface.Request).[`queryParams`](../wiki/Interface.Request#queryparams)

***

### respondAsync?

> `optional` **respondAsync**: `boolean`

Use background operations to send requests that Dataverse processes asynchronously.
Background operations are useful when you don't want to maintain a connection while a request runs.

#### Inherited from

[`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest).[`respondAsync`](../wiki/Interface.UnboundActionRequest#respondasync)

***

### signal?

> `optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`signal`](../wiki/Interface.Request#signal)

***

### tag?

> `optional` **tag**: `string`

Use this parameter to include a shared variable value that is accessible within a plug-in.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`tag`](../wiki/Interface.Request#tag)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`timeout`](../wiki/Interface.Request#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`token`](../wiki/Interface.Request#token)
