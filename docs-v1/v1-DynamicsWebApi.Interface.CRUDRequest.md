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

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`async`](../wiki/v1-DynamicsWebApi.Interface.Request#async) |
| <a id="collection"></a> `collection?` | `string` | The name of the Entity Collection or Entity Logical name. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`collection`](../wiki/v1-DynamicsWebApi.Interface.Request#collection) |
| <a id="id"></a> ~~`id?`~~ | `string` | **Deprecated** Use "key" instead. A String representing the Primary Key(GUID) of the record. | - |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`impersonate`](../wiki/v1-DynamicsWebApi.Interface.Request#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates the user.A String representing the GUID value for the Azure active directory object id. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`impersonateAAD`](../wiki/v1-DynamicsWebApi.Interface.Request#impersonateaad) |
| <a id="key"></a> `key?` | `string` | A String representing collection record's Primary Key (GUID) or Alternate Key(s). | - |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`noCache`](../wiki/v1-DynamicsWebApi.Interface.Request#nocache) |
| <a id="skipnamecheck"></a> `skipNameCheck?` | `boolean` | Skips the collection name check in DynamicsWebApi. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`skipNameCheck`](../wiki/v1-DynamicsWebApi.Interface.Request#skipnamecheck) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`timeout`](../wiki/v1-DynamicsWebApi.Interface.Request#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`token`](../wiki/v1-DynamicsWebApi.Interface.Request#token) |
