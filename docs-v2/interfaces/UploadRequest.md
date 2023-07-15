[dynamics-web-api](../v2-dynamics-web-api.md) / UploadRequest

# Interface: UploadRequest

## Hierarchy

- [`CRUDRequest`](CRUDRequest.md)

  ↳ **`UploadRequest`**

## Table of contents

### Properties

- [async](UploadRequest.md#async)
- [collection](UploadRequest.md#collection)
- [data](UploadRequest.md#data)
- [fieldName](UploadRequest.md#fieldname)
- [fileName](UploadRequest.md#filename)
- [impersonate](UploadRequest.md#impersonate)
- [impersonateAAD](UploadRequest.md#impersonateaad)
- [inChangeSet](UploadRequest.md#inchangeset)
- [key](UploadRequest.md#key)
- [noCache](UploadRequest.md#nocache)
- [signal](UploadRequest.md#signal)
- [timeout](UploadRequest.md#timeout)
- [token](UploadRequest.md#token)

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

• **data**: `Uint8Array` \| `Buffer`

Binary Buffer

___

### fieldName

• **fieldName**: `string`

File Field Name

___

### fileName

• **fileName**: `string`

Name of the file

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
