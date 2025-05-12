[dynamics-web-api](../wiki/v2-dynamics-web-api) / BoundFunctionRequest

# Interface: BoundFunctionRequest

## Extends

- [`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`Request`](../wiki/Interface.Request)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`Request`](../wiki/Interface.Request).[`async`](../wiki/Interface.Request#async)

***

### collection?

> `optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`collection`](../wiki/Interface.Request#collection)

***

### filter?

> `optional` **filter**: `string`

Use the $filter system query option to set criteria for which entities will be returned.

#### Inherited from

[`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`filter`](../wiki/Interface.UnboundFunctionRequest#filter)

***

### ~~functionName?~~

> `optional` **functionName**: `string`

Name of the function.

#### Deprecated

Use "name" parameter.

#### Inherited from

[`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`functionName`](../wiki/Interface.UnboundFunctionRequest#functionname)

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

### name?

> `optional` **name**: `string`

Name of the function.

#### Inherited from

[`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`name`](../wiki/Interface.UnboundFunctionRequest#name)

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`Request`](../wiki/Interface.Request).[`noCache`](../wiki/Interface.Request#nocache)

***

### parameters?

> `optional` **parameters**: `any`

Function's input parameters. Example: { param1: "test", param2: 3 }.

#### Inherited from

[`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`parameters`](../wiki/Interface.UnboundFunctionRequest#parameters)

***

### queryParams?

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

#### Inherited from

[`Request`](../wiki/Interface.Request).[`queryParams`](../wiki/Interface.Request#queryparams)

***

### select?

> `optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

#### Inherited from

[`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`select`](../wiki/Interface.UnboundFunctionRequest#select)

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
