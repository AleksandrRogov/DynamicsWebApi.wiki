# Interface: CRUDRequest

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).CRUDRequest

## Hierarchy

- [`Request`](../wiki/callbacks-DynamicsWebApi.Request)

  ↳ **`CRUDRequest`**

  ↳↳ [`CreateRequest`](../wiki/callbacks-DynamicsWebApi.CreateRequest)

  ↳↳ [`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase)

  ↳↳ [`DeleteRequest`](../wiki/callbacks-DynamicsWebApi.DeleteRequest)

  ↳↳ [`RetrieveRequest`](../wiki/callbacks-DynamicsWebApi.RetrieveRequest)

  ↳↳ [`UploadRequest`](../wiki/callbacks-DynamicsWebApi.UploadRequest)

  ↳↳ [`DownloadRequest`](../wiki/callbacks-DynamicsWebApi.DownloadRequest)

## Table of contents

### Properties

- [async](../wiki/callbacks-DynamicsWebApi.CRUDRequest#async)
- [collection](../wiki/callbacks-DynamicsWebApi.CRUDRequest#collection)
- [id](../wiki/callbacks-DynamicsWebApi.CRUDRequest#id)
- [impersonate](../wiki/callbacks-DynamicsWebApi.CRUDRequest#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.CRUDRequest#impersonateaad)
- [key](../wiki/callbacks-DynamicsWebApi.CRUDRequest#key)
- [noCache](../wiki/callbacks-DynamicsWebApi.CRUDRequest#nocache)
- [skipNameCheck](../wiki/callbacks-DynamicsWebApi.CRUDRequest#skipnamecheck)
- [timeout](../wiki/callbacks-DynamicsWebApi.CRUDRequest#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.CRUDRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[async](../wiki/callbacks-DynamicsWebApi.Request#async)

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[collection](../wiki/callbacks-DynamicsWebApi.Request#collection)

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

[Request](../wiki/callbacks-DynamicsWebApi.Request).[impersonate](../wiki/callbacks-DynamicsWebApi.Request#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[impersonateAAD](../wiki/callbacks-DynamicsWebApi.Request#impersonateaad)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[noCache](../wiki/callbacks-DynamicsWebApi.Request#nocache)

___

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[skipNameCheck](../wiki/callbacks-DynamicsWebApi.Request#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[timeout](../wiki/callbacks-DynamicsWebApi.Request#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[token](../wiki/callbacks-DynamicsWebApi.Request#token)
