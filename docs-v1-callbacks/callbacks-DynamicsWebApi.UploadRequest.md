# Interface: UploadRequest

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).UploadRequest

## Hierarchy

- [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.CRUDRequest)

  ↳ **`UploadRequest`**

## Table of contents

### Properties

- [async](../wiki/callbacks-DynamicsWebApi.UploadRequest#async)
- [collection](../wiki/callbacks-DynamicsWebApi.UploadRequest#collection)
- [data](../wiki/callbacks-DynamicsWebApi.UploadRequest#data)
- [fieldName](../wiki/callbacks-DynamicsWebApi.UploadRequest#fieldname)
- [fileName](../wiki/callbacks-DynamicsWebApi.UploadRequest#filename)
- [id](../wiki/callbacks-DynamicsWebApi.UploadRequest#id)
- [impersonate](../wiki/callbacks-DynamicsWebApi.UploadRequest#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.UploadRequest#impersonateaad)
- [key](../wiki/callbacks-DynamicsWebApi.UploadRequest#key)
- [noCache](../wiki/callbacks-DynamicsWebApi.UploadRequest#nocache)
- [skipNameCheck](../wiki/callbacks-DynamicsWebApi.UploadRequest#skipnamecheck)
- [timeout](../wiki/callbacks-DynamicsWebApi.UploadRequest#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.UploadRequest#token)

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
