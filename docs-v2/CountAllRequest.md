# Interface: CountAllRequest

## Hierarchy

- [`CountRequest`](../wiki/CountRequest)

  ↳ **`CountAllRequest`**

## Table of contents

### Properties

- [async](../wiki/CountAllRequest#async)
- [collection](../wiki/CountAllRequest#collection)
- [filter](../wiki/CountAllRequest#filter)
- [headers](../wiki/CountAllRequest#headers)
- [impersonate](../wiki/CountAllRequest#impersonate)
- [impersonateAAD](../wiki/CountAllRequest#impersonateaad)
- [inChangeSet](../wiki/CountAllRequest#inchangeset)
- [noCache](../wiki/CountAllRequest#nocache)
- [queryParams](../wiki/CountAllRequest#queryparams)
- [select](../wiki/CountAllRequest#select)
- [signal](../wiki/CountAllRequest#signal)
- [timeout](../wiki/CountAllRequest#timeout)
- [token](../wiki/CountAllRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CountRequest](../wiki/CountRequest).[async](../wiki/CountRequest#async)

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Overrides

[CountRequest](../wiki/CountRequest).[collection](../wiki/CountRequest#collection)

___

### filter

• `Optional` **filter**: `string`

Use the $filter system query option to set criteria for which entities will be returned.

#### Inherited from

[CountRequest](../wiki/CountRequest).[filter](../wiki/CountRequest#filter)

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[CountRequest](../wiki/CountRequest).[headers](../wiki/CountRequest#headers)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[CountRequest](../wiki/CountRequest).[impersonate](../wiki/CountRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[CountRequest](../wiki/CountRequest).[impersonateAAD](../wiki/CountRequest#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[CountRequest](../wiki/CountRequest).[inChangeSet](../wiki/CountRequest#inchangeset)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CountRequest](../wiki/CountRequest).[noCache](../wiki/CountRequest#nocache)

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[CountRequest](../wiki/CountRequest).[queryParams](../wiki/CountRequest#queryparams)

___

### select

• `Optional` **select**: `string`[]

An Array (of strings) representing the $select OData System Query Option to control which attributes will be returned.

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[CountRequest](../wiki/CountRequest).[signal](../wiki/CountRequest#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CountRequest](../wiki/CountRequest).[timeout](../wiki/CountRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CountRequest](../wiki/CountRequest).[token](../wiki/CountRequest#token)
