[dynamics-web-api](../v2-dynamics-web-api.md) / UpdateEntityRequest

# Interface: UpdateEntityRequest

## Hierarchy

- [`CRUDRequest`](CRUDRequest.md)

  ↳ **`UpdateEntityRequest`**

## Table of contents

### Properties

- [async](UpdateEntityRequest.md#async)
- [collection](UpdateEntityRequest.md#collection)
- [data](UpdateEntityRequest.md#data)
- [impersonate](UpdateEntityRequest.md#impersonate)
- [impersonateAAD](UpdateEntityRequest.md#impersonateaad)
- [inChangeSet](UpdateEntityRequest.md#inchangeset)
- [key](UpdateEntityRequest.md#key)
- [mergeLabels](UpdateEntityRequest.md#mergelabels)
- [noCache](UpdateEntityRequest.md#nocache)
- [signal](UpdateEntityRequest.md#signal)
- [timeout](UpdateEntityRequest.md#timeout)
- [token](UpdateEntityRequest.md#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](CRUDRequest.md).[async](CRUDRequest.md#async)

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[collection](CRUDRequest.md#collection)

___

### data

• **data**: `any`

An object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties).

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[impersonate](CRUDRequest.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[impersonateAAD](CRUDRequest.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[inChangeSet](CRUDRequest.md#inchangeset)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](CRUDRequest.md).[key](CRUDRequest.md#key)

___

### mergeLabels

• `Optional` **mergeLabels**: `boolean`

Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false.

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[noCache](CRUDRequest.md#nocache)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[signal](CRUDRequest.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[timeout](CRUDRequest.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[token](CRUDRequest.md#token)
