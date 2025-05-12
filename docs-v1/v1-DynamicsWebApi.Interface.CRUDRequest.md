[dynamics-web-api-wiki](../wiki/v1-v1-dynamics-web-api) / [DynamicsWebApi](../wiki/v1-Namespace.DynamicsWebApi) / CRUDRequest

# Interface: CRUDRequest

## Extends

- [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request)

## Extended by

- [`CreateRequest`](../wiki/v1-DynamicsWebApi.Interface.CreateRequest)
- [`UpdateRequestBase`](../wiki/v1-DynamicsWebApi.Interface.UpdateRequestBase)
- [`DeleteRequest`](../wiki/v1-DynamicsWebApi.Interface.DeleteRequest)
- [`RetrieveRequest`](../wiki/v1-DynamicsWebApi.Interface.RetrieveRequest)
- [`UploadRequest`](../wiki/v1-DynamicsWebApi.Interface.UploadRequest)
- [`DownloadRequest`](../wiki/v1-DynamicsWebApi.Interface.DownloadRequest)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`async`](../wiki/v1-DynamicsWebApi.Interface.Request#async)

***

### collection?

> `optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`collection`](../wiki/v1-DynamicsWebApi.Interface.Request#collection)

***

### ~~id?~~

> `optional` **id**: `string`

#### Deprecated

Use "key" instead. A String representing the Primary Key(GUID) of the record.

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`impersonate`](../wiki/v1-DynamicsWebApi.Interface.Request#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`impersonateAAD`](../wiki/v1-DynamicsWebApi.Interface.Request#impersonateaad)

***

### key?

> `optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`noCache`](../wiki/v1-DynamicsWebApi.Interface.Request#nocache)

***

### skipNameCheck?

> `optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`skipNameCheck`](../wiki/v1-DynamicsWebApi.Interface.Request#skipnamecheck)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`timeout`](../wiki/v1-DynamicsWebApi.Interface.Request#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`token`](../wiki/v1-DynamicsWebApi.Interface.Request#token)
