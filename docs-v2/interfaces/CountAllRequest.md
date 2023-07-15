[dynamics-web-api](../v2-dynamics-web-api.md) / CountAllRequest

# Interface: CountAllRequest

## Hierarchy

- [`CountRequest`](CountRequest.md)

  ↳ **`CountAllRequest`**

## Table of contents

### Properties

- [async](CountAllRequest.md#async)
- [collection](CountAllRequest.md#collection)
- [filter](CountAllRequest.md#filter)
- [impersonate](CountAllRequest.md#impersonate)
- [impersonateAAD](CountAllRequest.md#impersonateaad)
- [inChangeSet](CountAllRequest.md#inchangeset)
- [noCache](CountAllRequest.md#nocache)
- [select](CountAllRequest.md#select)
- [signal](CountAllRequest.md#signal)
- [timeout](CountAllRequest.md#timeout)
- [token](CountAllRequest.md#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CountRequest](CountRequest.md).[async](CountRequest.md#async)

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[CountRequest](CountRequest.md).[collection](CountRequest.md#collection)

___

### filter

• `Optional` **filter**: `string`

Use the $filter system query option to set criteria for which entities will be returned.

#### Inherited from

[CountRequest](CountRequest.md).[filter](CountRequest.md#filter)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[CountRequest](CountRequest.md).[impersonate](CountRequest.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[CountRequest](CountRequest.md).[impersonateAAD](CountRequest.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[CountRequest](CountRequest.md).[inChangeSet](CountRequest.md#inchangeset)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CountRequest](CountRequest.md).[noCache](CountRequest.md#nocache)

___

### select

• `Optional` **select**: `string`[]

An Array (of strings) representing the $select OData System Query Option to control which attributes will be returned.

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[CountRequest](CountRequest.md).[signal](CountRequest.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CountRequest](CountRequest.md).[timeout](CountRequest.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CountRequest](CountRequest.md).[token](CountRequest.md#token)
