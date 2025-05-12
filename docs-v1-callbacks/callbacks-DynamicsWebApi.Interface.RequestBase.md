[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / RequestBase

# Interface: RequestBase

## Extended by

- [`BatchRequest`](../wiki/callbacks-DynamicsWebApi.Interface.BatchRequest)
- [`Request`](../wiki/callbacks-DynamicsWebApi.Interface.Request)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.
