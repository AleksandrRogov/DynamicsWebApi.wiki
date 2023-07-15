[dynamics-web-api](../v2-dynamics-web-api.md) / BoundActionRequest

# Interface: BoundActionRequest<TAction\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `TAction` | `any` |

## Hierarchy

- [`UnboundActionRequest`](UnboundActionRequest.md)<`TAction`\>

- [`Request`](Request.md)

  ↳ **`BoundActionRequest`**

## Table of contents

### Properties

- [action](BoundActionRequest.md#action)
- [actionName](BoundActionRequest.md#actionname)
- [async](BoundActionRequest.md#async)
- [collection](BoundActionRequest.md#collection)
- [impersonate](BoundActionRequest.md#impersonate)
- [impersonateAAD](BoundActionRequest.md#impersonateaad)
- [inChangeSet](BoundActionRequest.md#inchangeset)
- [key](BoundActionRequest.md#key)
- [noCache](BoundActionRequest.md#nocache)
- [signal](BoundActionRequest.md#signal)
- [timeout](BoundActionRequest.md#timeout)
- [token](BoundActionRequest.md#token)

## Properties

### action

• `Optional` **action**: `TAction`

An object that represents a Dynamics 365 action.

#### Inherited from

[UnboundActionRequest](UnboundActionRequest.md).[action](UnboundActionRequest.md#action)

___

### actionName

• **actionName**: `string`

A name of the Web API action.

#### Inherited from

[UnboundActionRequest](UnboundActionRequest.md).[actionName](UnboundActionRequest.md#actionname)

___

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[Request](Request.md).[async](Request.md#async)

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[Request](Request.md).[collection](Request.md#collection)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[Request](Request.md).[impersonate](Request.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[Request](Request.md).[impersonateAAD](Request.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[Request](Request.md).[inChangeSet](Request.md#inchangeset)

___

### key

• `Optional` **key**: `string`

A String representing the GUID value for the record.

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[Request](Request.md).[noCache](Request.md#nocache)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[Request](Request.md).[signal](Request.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[Request](Request.md).[timeout](Request.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[Request](Request.md).[token](Request.md#token)
