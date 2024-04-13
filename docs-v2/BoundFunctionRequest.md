# Interface: BoundFunctionRequest

## Hierarchy

- [`UnboundFunctionRequest`](../wiki/UnboundFunctionRequest)

- [`Request`](../wiki/Request)

  ↳ **`BoundFunctionRequest`**

## Table of contents

### Properties

- [async](../wiki/BoundFunctionRequest#async)
- [collection](../wiki/BoundFunctionRequest#collection)
- [filter](../wiki/BoundFunctionRequest#filter)
- [functionName](../wiki/BoundFunctionRequest#functionname)
- [headers](../wiki/BoundFunctionRequest#headers)
- [impersonate](../wiki/BoundFunctionRequest#impersonate)
- [impersonateAAD](../wiki/BoundFunctionRequest#impersonateaad)
- [inChangeSet](../wiki/BoundFunctionRequest#inchangeset)
- [key](../wiki/BoundFunctionRequest#key)
- [name](../wiki/BoundFunctionRequest#name)
- [noCache](../wiki/BoundFunctionRequest#nocache)
- [parameters](../wiki/BoundFunctionRequest#parameters)
- [queryParams](../wiki/BoundFunctionRequest#queryparams)
- [select](../wiki/BoundFunctionRequest#select)
- [signal](../wiki/BoundFunctionRequest#signal)
- [timeout](../wiki/BoundFunctionRequest#timeout)
- [token](../wiki/BoundFunctionRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[Request](../wiki/Request).[async](../wiki/Request#async)

___

### collection

• `Optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[Request](../wiki/Request).[collection](../wiki/Request#collection)

___

### filter

• `Optional` **filter**: `string`

Use the $filter system query option to set criteria for which entities will be returned.

#### Inherited from

[UnboundFunctionRequest](../wiki/UnboundFunctionRequest).[filter](../wiki/UnboundFunctionRequest#filter)

___

### functionName

• `Optional` **functionName**: `string`

Name of the function.

**`Deprecated`**

Use "name" parameter.

#### Inherited from

[UnboundFunctionRequest](../wiki/UnboundFunctionRequest).[functionName](../wiki/UnboundFunctionRequest#functionname)

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[Request](../wiki/Request).[headers](../wiki/Request#headers)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[Request](../wiki/Request).[impersonate](../wiki/Request#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[Request](../wiki/Request).[impersonateAAD](../wiki/Request#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[Request](../wiki/Request).[inChangeSet](../wiki/Request#inchangeset)

___

### key

• `Optional` **key**: `string`

A String representing the GUID value for the record.

___

### name

• `Optional` **name**: `string`

Name of the function.

#### Inherited from

[UnboundFunctionRequest](../wiki/UnboundFunctionRequest).[name](../wiki/UnboundFunctionRequest#name)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[Request](../wiki/Request).[noCache](../wiki/Request#nocache)

___

### parameters

• `Optional` **parameters**: `any`

Function's input parameters. Example: { param1: "test", param2: 3 }.

#### Inherited from

[UnboundFunctionRequest](../wiki/UnboundFunctionRequest).[parameters](../wiki/UnboundFunctionRequest#parameters)

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[Request](../wiki/Request).[queryParams](../wiki/Request#queryparams)

___

### select

• `Optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

#### Inherited from

[UnboundFunctionRequest](../wiki/UnboundFunctionRequest).[select](../wiki/UnboundFunctionRequest#select)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[Request](../wiki/Request).[signal](../wiki/Request#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[Request](../wiki/Request).[timeout](../wiki/Request#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[Request](../wiki/Request).[token](../wiki/Request#token)
