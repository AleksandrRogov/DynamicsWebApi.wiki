[dynamics-web-api](../v2-dynamics-web-api.md) / CRUDRequest

# Interface: CRUDRequest

## Hierarchy

- [`Request`](Request.md)

  ↳ **`CRUDRequest`**

  ↳↳ [`CreateRequest`](CreateRequest.md)

  ↳↳ [`UpdateRequestBase`](UpdateRequestBase.md)

  ↳↳ [`UpdateSinglePropertyRequest`](UpdateSinglePropertyRequest.md)

  ↳↳ [`DeleteRequest`](DeleteRequest.md)

  ↳↳ [`RetrieveRequest`](RetrieveRequest.md)

  ↳↳ [`UpdateEntityRequest`](UpdateEntityRequest.md)

  ↳↳ [`UploadRequest`](UploadRequest.md)

  ↳↳ [`DownloadRequest`](DownloadRequest.md)

## Table of contents

### Properties

- [async](CRUDRequest.md#async)
- [collection](CRUDRequest.md#collection)
- [impersonate](CRUDRequest.md#impersonate)
- [impersonateAAD](CRUDRequest.md#impersonateaad)
- [inChangeSet](CRUDRequest.md#inchangeset)
- [key](CRUDRequest.md#key)
- [noCache](CRUDRequest.md#nocache)
- [signal](CRUDRequest.md#signal)
- [timeout](CRUDRequest.md#timeout)
- [token](CRUDRequest.md#token)

## Properties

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

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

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
