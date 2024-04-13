# Interface: CRUDRequest

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).CRUDRequest

## Hierarchy

- [`Request`](../wiki/v1-DynamicsWebApi.Request)

  ↳ **`CRUDRequest`**

  ↳↳ [`CreateRequest`](../wiki/v1-DynamicsWebApi.CreateRequest)

  ↳↳ [`UpdateRequestBase`](../wiki/v1-DynamicsWebApi.UpdateRequestBase)

  ↳↳ [`DeleteRequest`](../wiki/v1-DynamicsWebApi.DeleteRequest)

  ↳↳ [`RetrieveRequest`](../wiki/v1-DynamicsWebApi.RetrieveRequest)

  ↳↳ [`UploadRequest`](../wiki/v1-DynamicsWebApi.UploadRequest)

  ↳↳ [`DownloadRequest`](../wiki/v1-DynamicsWebApi.DownloadRequest)

## Table of contents

### Properties

- [async](../wiki/v1-DynamicsWebApi.CRUDRequest#async)
- [collection](../wiki/v1-DynamicsWebApi.CRUDRequest#collection)
- [id](../wiki/v1-DynamicsWebApi.CRUDRequest#id)
- [impersonate](../wiki/v1-DynamicsWebApi.CRUDRequest#impersonate)
- [impersonateAAD](../wiki/v1-DynamicsWebApi.CRUDRequest#impersonateaad)
- [key](../wiki/v1-DynamicsWebApi.CRUDRequest#key)
- [noCache](../wiki/v1-DynamicsWebApi.CRUDRequest#nocache)
- [skipNameCheck](../wiki/v1-DynamicsWebApi.CRUDRequest#skipnamecheck)
- [timeout](../wiki/v1-DynamicsWebApi.CRUDRequest#timeout)
- [token](../wiki/v1-DynamicsWebApi.CRUDRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[async](../wiki/v1-DynamicsWebApi.Request#async)

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[collection](../wiki/v1-DynamicsWebApi.Request#collection)

___

### id

• `Optional` **id**: `string`

**`Deprecated`**

Use "key" instead. A String representing the Primary Key(GUID) of the record.

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[impersonate](../wiki/v1-DynamicsWebApi.Request#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[impersonateAAD](../wiki/v1-DynamicsWebApi.Request#impersonateaad)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[noCache](../wiki/v1-DynamicsWebApi.Request#nocache)

___

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[skipNameCheck](../wiki/v1-DynamicsWebApi.Request#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[timeout](../wiki/v1-DynamicsWebApi.Request#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[token](../wiki/v1-DynamicsWebApi.Request#token)
