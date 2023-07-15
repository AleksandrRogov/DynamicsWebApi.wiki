# Interface: BatchRequest

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).BatchRequest

## Hierarchy

- [`RequestBase`](../wiki/callbacks-DynamicsWebApi.RequestBase)

  ↳ **`BatchRequest`**

## Table of contents

### Properties

- [async](../wiki/callbacks-DynamicsWebApi.BatchRequest#async)
- [continueOnError](../wiki/callbacks-DynamicsWebApi.BatchRequest#continueonerror)
- [impersonate](../wiki/callbacks-DynamicsWebApi.BatchRequest#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.BatchRequest#impersonateaad)
- [noCache](../wiki/callbacks-DynamicsWebApi.BatchRequest#nocache)
- [timeout](../wiki/callbacks-DynamicsWebApi.BatchRequest#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.BatchRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[RequestBase](../wiki/callbacks-DynamicsWebApi.RequestBase).[async](../wiki/callbacks-DynamicsWebApi.RequestBase#async)

___

### continueOnError

• `Optional` **continueOnError**: `boolean`

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[RequestBase](../wiki/callbacks-DynamicsWebApi.RequestBase).[impersonate](../wiki/callbacks-DynamicsWebApi.RequestBase#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[RequestBase](../wiki/callbacks-DynamicsWebApi.RequestBase).[impersonateAAD](../wiki/callbacks-DynamicsWebApi.RequestBase#impersonateaad)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[RequestBase](../wiki/callbacks-DynamicsWebApi.RequestBase).[noCache](../wiki/callbacks-DynamicsWebApi.RequestBase#nocache)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[RequestBase](../wiki/callbacks-DynamicsWebApi.RequestBase).[timeout](../wiki/callbacks-DynamicsWebApi.RequestBase#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[RequestBase](../wiki/callbacks-DynamicsWebApi.RequestBase).[token](../wiki/callbacks-DynamicsWebApi.RequestBase#token)
