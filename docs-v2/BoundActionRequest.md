# Interface: BoundActionRequest<TAction\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `TAction` | `any` |

## Hierarchy

- [`UnboundActionRequest`](../wiki/UnboundActionRequest)<`TAction`\>

- [`Request`](../wiki/Request)

  ↳ **`BoundActionRequest`**

## Table of contents

### Properties

- [action](../wiki/BoundActionRequest#action)
- [actionName](../wiki/BoundActionRequest#actionname)
- [async](../wiki/BoundActionRequest#async)
- [collection](../wiki/BoundActionRequest#collection)
- [headers](../wiki/BoundActionRequest#headers)
- [impersonate](../wiki/BoundActionRequest#impersonate)
- [impersonateAAD](../wiki/BoundActionRequest#impersonateaad)
- [inChangeSet](../wiki/BoundActionRequest#inchangeset)
- [key](../wiki/BoundActionRequest#key)
- [noCache](../wiki/BoundActionRequest#nocache)
- [queryParams](../wiki/BoundActionRequest#queryparams)
- [signal](../wiki/BoundActionRequest#signal)
- [timeout](../wiki/BoundActionRequest#timeout)
- [token](../wiki/BoundActionRequest#token)

## Properties

### action

• `Optional` **action**: `TAction`

An object that represents a Dynamics 365 action.

#### Inherited from

[UnboundActionRequest](../wiki/UnboundActionRequest).[action](../wiki/UnboundActionRequest#action)

___

### actionName

• **actionName**: `string`

A name of the Web API action.

#### Inherited from

[UnboundActionRequest](../wiki/UnboundActionRequest).[actionName](../wiki/UnboundActionRequest#actionname)

___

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

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[Request](../wiki/Request).[noCache](../wiki/Request#nocache)

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[Request](../wiki/Request).[queryParams](../wiki/Request#queryparams)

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
