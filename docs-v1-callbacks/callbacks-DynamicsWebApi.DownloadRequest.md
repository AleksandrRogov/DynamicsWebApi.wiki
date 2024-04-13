# Interface: DownloadRequest

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).DownloadRequest

## Hierarchy

- [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.CRUDRequest)

  ↳ **`DownloadRequest`**

## Table of contents

### Properties

- [async](../wiki/callbacks-DynamicsWebApi.DownloadRequest#async)
- [collection](../wiki/callbacks-DynamicsWebApi.DownloadRequest#collection)
- [fieldName](../wiki/callbacks-DynamicsWebApi.DownloadRequest#fieldname)
- [id](../wiki/callbacks-DynamicsWebApi.DownloadRequest#id)
- [impersonate](../wiki/callbacks-DynamicsWebApi.DownloadRequest#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.DownloadRequest#impersonateaad)
- [key](../wiki/callbacks-DynamicsWebApi.DownloadRequest#key)
- [noCache](../wiki/callbacks-DynamicsWebApi.DownloadRequest#nocache)
- [skipNameCheck](../wiki/callbacks-DynamicsWebApi.DownloadRequest#skipnamecheck)
- [timeout](../wiki/callbacks-DynamicsWebApi.DownloadRequest#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.DownloadRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[async](../wiki/callbacks-DynamicsWebApi.CRUDRequest#async)

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[collection](../wiki/callbacks-DynamicsWebApi.CRUDRequest#collection)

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

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[id](../wiki/callbacks-DynamicsWebApi.CRUDRequest#id)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[impersonate](../wiki/callbacks-DynamicsWebApi.CRUDRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[impersonateAAD](../wiki/callbacks-DynamicsWebApi.CRUDRequest#impersonateaad)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[key](../wiki/callbacks-DynamicsWebApi.CRUDRequest#key)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[noCache](../wiki/callbacks-DynamicsWebApi.CRUDRequest#nocache)

___

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[skipNameCheck](../wiki/callbacks-DynamicsWebApi.CRUDRequest#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[timeout](../wiki/callbacks-DynamicsWebApi.CRUDRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[token](../wiki/callbacks-DynamicsWebApi.CRUDRequest#token)
