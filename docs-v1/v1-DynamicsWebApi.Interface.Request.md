[dynamics-web-api-wiki](../wiki/v1-v1-dynamics-web-api) / [DynamicsWebApi](../wiki/v1-Namespace.DynamicsWebApi) / Request

# Interface: Request

## Extends

- [`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase)

## Extended by

- [`CRUDRequest`](../wiki/v1-DynamicsWebApi.Interface.CRUDRequest)
- [`RetrieveMultipleRequest`](../wiki/v1-DynamicsWebApi.Interface.RetrieveMultipleRequest)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`async`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#async) |
| <a id="collection"></a> `collection?` | `string` | The name of the Entity Collection or Entity Logical name. | - |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id. | [`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`impersonate`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates the user.A String representing the GUID value for the Azure active directory object id. | [`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`impersonateAAD`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#impersonateaad) |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`noCache`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#nocache) |
| <a id="skipnamecheck"></a> `skipNameCheck?` | `boolean` | Skips the collection name check in DynamicsWebApi. | - |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`timeout`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`token`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#token) |
