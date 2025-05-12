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

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`async`](../wiki/callbacks-DynamicsWebApi.Interface.Request#async) |
| <a id="collection"></a> `collection?` | `string` | The name of the Entity Collection or Entity Logical name. | [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`collection`](../wiki/callbacks-DynamicsWebApi.Interface.Request#collection) |
| <a id="id"></a> ~~`id?`~~ | `string` | **Deprecated** Use "key" instead. A String representing the Primary Key(GUID) of the record. | - |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id. | [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`impersonate`](../wiki/callbacks-DynamicsWebApi.Interface.Request#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates the user.A String representing the GUID value for the Azure active directory object id. | [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`impersonateAAD`](../wiki/callbacks-DynamicsWebApi.Interface.Request#impersonateaad) |
| <a id="key"></a> `key?` | `string` | A String representing collection record's Primary Key (GUID) or Alternate Key(s). | - |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`noCache`](../wiki/callbacks-DynamicsWebApi.Interface.Request#nocache) |
| <a id="skipnamecheck"></a> `skipNameCheck?` | `boolean` | Skips the collection name check in DynamicsWebApi. | [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`skipNameCheck`](../wiki/callbacks-DynamicsWebApi.Interface.Request#skipnamecheck) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`timeout`](../wiki/callbacks-DynamicsWebApi.Interface.Request#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request).[`token`](../wiki/callbacks-DynamicsWebApi.Interface.Request#token) |
