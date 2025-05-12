[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / RequestBase

# Interface: RequestBase

## Extended by

- [`BatchRequest`](../wiki/callbacks-DynamicsWebApi.Interface.BatchRequest)
- [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request)

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id. |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates the user.A String representing the GUID value for the Azure active directory object id. |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. |
