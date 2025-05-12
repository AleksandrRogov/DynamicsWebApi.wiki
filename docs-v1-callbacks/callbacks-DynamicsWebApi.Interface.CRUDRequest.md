[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / CRUDRequest

# Interface: CRUDRequest

## Extends

- [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request)

## Extended by

- [`CreateRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CreateRequest)
- [`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase)
- [`DeleteRequest`](../wiki/callbacks-DynamicsWebApi.Interface.DeleteRequest)
- [`RetrieveRequest`](../wiki/callbacks-DynamicsWebApi.Interface.RetrieveRequest)
- [`UploadRequest`](../wiki/callbacks-DynamicsWebApi.Interface.UploadRequest)
- [`DownloadRequest`](../wiki/callbacks-DynamicsWebApi.Interface.DownloadRequest)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`async`](../wiki/callbacks-DynamicsWebApi.Interface.Request#async)

***

### collection?

> `optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`collection`](../wiki/callbacks-DynamicsWebApi.Interface.Request#collection)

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

[`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`impersonate`](../wiki/callbacks-DynamicsWebApi.Interface.Request#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`impersonateAAD`](../wiki/callbacks-DynamicsWebApi.Interface.Request#impersonateaad)

***

### key?

> `optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`noCache`](../wiki/callbacks-DynamicsWebApi.Interface.Request#nocache)

***

### skipNameCheck?

> `optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`skipNameCheck`](../wiki/callbacks-DynamicsWebApi.Interface.Request#skipnamecheck)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`timeout`](../wiki/callbacks-DynamicsWebApi.Interface.Request#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`token`](../wiki/callbacks-DynamicsWebApi.Interface.Request#token)
