[dynamics-web-api-wiki](../wiki/v1-v1-dynamics-web-api) / [DynamicsWebApi](../wiki/v1-Namespace.DynamicsWebApi) / BatchRequest

# Interface: BatchRequest

## Extends

- [`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`async`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#async)

***

### continueOnError?

> `optional` **continueOnError**: `boolean`

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`impersonate`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`impersonateAAD`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#impersonateaad)

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`noCache`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#nocache)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`timeout`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`RequestBase`](../wiki/v1-DynamicsWebApi.Interface.RequestBase).[`token`](../wiki/v1-DynamicsWebApi.Interface.RequestBase#token)
