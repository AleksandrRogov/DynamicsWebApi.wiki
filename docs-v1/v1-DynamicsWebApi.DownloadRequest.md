# Interface: DownloadRequest

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).DownloadRequest

## Hierarchy

- [`CRUDRequest`](../wiki/v1-DynamicsWebApi.CRUDRequest)

  ↳ **`DownloadRequest`**

## Table of contents

### Properties

- [async](../wiki/v1-DynamicsWebApi.DownloadRequest#async)
- [collection](../wiki/v1-DynamicsWebApi.DownloadRequest#collection)
- [fieldName](../wiki/v1-DynamicsWebApi.DownloadRequest#fieldname)
- [id](../wiki/v1-DynamicsWebApi.DownloadRequest#id)
- [impersonate](../wiki/v1-DynamicsWebApi.DownloadRequest#impersonate)
- [impersonateAAD](../wiki/v1-DynamicsWebApi.DownloadRequest#impersonateaad)
- [key](../wiki/v1-DynamicsWebApi.DownloadRequest#key)
- [noCache](../wiki/v1-DynamicsWebApi.DownloadRequest#nocache)
- [skipNameCheck](../wiki/v1-DynamicsWebApi.DownloadRequest#skipnamecheck)
- [timeout](../wiki/v1-DynamicsWebApi.DownloadRequest#timeout)
- [token](../wiki/v1-DynamicsWebApi.DownloadRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[async](../wiki/v1-DynamicsWebApi.CRUDRequest#async)

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[collection](../wiki/v1-DynamicsWebApi.CRUDRequest#collection)

___

### fieldName

• **fieldName**: `string`

File Field Name

___

### id

• `Optional` **id**: `string`

**`Deprecated`**

Use "key" instead. A String representing the Primary Key(GUID) of the record.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[id](../wiki/v1-DynamicsWebApi.CRUDRequest#id)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[impersonate](../wiki/v1-DynamicsWebApi.CRUDRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[impersonateAAD](../wiki/v1-DynamicsWebApi.CRUDRequest#impersonateaad)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[key](../wiki/v1-DynamicsWebApi.CRUDRequest#key)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[noCache](../wiki/v1-DynamicsWebApi.CRUDRequest#nocache)

___

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[skipNameCheck](../wiki/v1-DynamicsWebApi.CRUDRequest#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[timeout](../wiki/v1-DynamicsWebApi.CRUDRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[token](../wiki/v1-DynamicsWebApi.CRUDRequest#token)
