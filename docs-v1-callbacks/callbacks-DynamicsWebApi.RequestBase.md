# Interface: RequestBase

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).RequestBase

## Hierarchy

- **`RequestBase`**

  ↳ [`BatchRequest`](../wiki/callbacks-DynamicsWebApi.BatchRequest)

  ↳ [`Request`](../wiki/callbacks-DynamicsWebApi.Request)

## Table of contents

### Properties

- [async](../wiki/callbacks-DynamicsWebApi.RequestBase#async)
- [impersonate](../wiki/callbacks-DynamicsWebApi.RequestBase#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.RequestBase#impersonateaad)
- [noCache](../wiki/callbacks-DynamicsWebApi.RequestBase#nocache)
- [timeout](../wiki/callbacks-DynamicsWebApi.RequestBase#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.RequestBase#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.
