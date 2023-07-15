[dynamics-web-api](../v2-dynamics-web-api.md) / UnboundActionRequest

# Interface: UnboundActionRequest<TAction\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `TAction` | `any` |

## Hierarchy

- [`BaseRequest`](BaseRequest.md)

  ↳ **`UnboundActionRequest`**

  ↳↳ [`BoundActionRequest`](BoundActionRequest.md)

## Table of contents

### Properties

- [action](UnboundActionRequest.md#action)
- [actionName](UnboundActionRequest.md#actionname)
- [async](UnboundActionRequest.md#async)
- [impersonate](UnboundActionRequest.md#impersonate)
- [impersonateAAD](UnboundActionRequest.md#impersonateaad)
- [inChangeSet](UnboundActionRequest.md#inchangeset)
- [noCache](UnboundActionRequest.md#nocache)
- [signal](UnboundActionRequest.md#signal)
- [timeout](UnboundActionRequest.md#timeout)
- [token](UnboundActionRequest.md#token)

## Properties

### action

• `Optional` **action**: `TAction`

An object that represents a Dynamics 365 action.

___

### actionName

• **actionName**: `string`

A name of the Web API action.

___

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[BaseRequest](BaseRequest.md).[async](BaseRequest.md#async)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[BaseRequest](BaseRequest.md).[impersonate](BaseRequest.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[BaseRequest](BaseRequest.md).[impersonateAAD](BaseRequest.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[BaseRequest](BaseRequest.md).[inChangeSet](BaseRequest.md#inchangeset)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[BaseRequest](BaseRequest.md).[noCache](BaseRequest.md#nocache)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[BaseRequest](BaseRequest.md).[signal](BaseRequest.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[BaseRequest](BaseRequest.md).[timeout](BaseRequest.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[BaseRequest](BaseRequest.md).[token](BaseRequest.md#token)
