[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / UploadRequest

# Interface: UploadRequest

## Extends

- [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`async`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#async)

***

### collection?

> `optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`collection`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#collection)

***

### data

> **data**: `Uint8Array`\<`ArrayBufferLike`\> \| `Buffer`\<`ArrayBufferLike`\>

Binary Buffer

***

### fieldName

> **fieldName**: `string`

File Field Name

***

### fileName

> **fileName**: `string`

Name of the file

***

### ~~id?~~

> `optional` **id**: `string`

#### Deprecated

Use "key" instead. A String representing the Primary Key(GUID) of the record.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`id`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#id)

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`impersonate`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`impersonateAAD`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#impersonateaad)

***

### key?

> `optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`key`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#key)

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`noCache`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#nocache)

***

### skipNameCheck?

> `optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`skipNameCheck`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#skipnamecheck)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`timeout`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`token`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#token)
