[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / BatchRequest

# Interface: BatchRequest

## Extends

- [`RequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`RequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase).[`async`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase#async)

***

### continueOnError?

> `optional` **continueOnError**: `boolean`

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[`RequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase).[`impersonate`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[`RequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase).[`impersonateAAD`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase#impersonateaad)

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`RequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase).[`noCache`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase#nocache)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`RequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase).[`timeout`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`RequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase).[`token`](../wiki/callbacks-DynamicsWebApi.Interface.RequestBase#token)
