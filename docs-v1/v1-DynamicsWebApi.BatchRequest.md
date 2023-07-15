# Interface: BatchRequest

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).BatchRequest

## Hierarchy

- [`RequestBase`](../wiki/v1-DynamicsWebApi.RequestBase)

  ↳ **`BatchRequest`**

## Table of contents

### Properties

- [async](../wiki/v1-DynamicsWebApi.BatchRequest#async)
- [continueOnError](../wiki/v1-DynamicsWebApi.BatchRequest#continueonerror)
- [impersonate](../wiki/v1-DynamicsWebApi.BatchRequest#impersonate)
- [impersonateAAD](../wiki/v1-DynamicsWebApi.BatchRequest#impersonateaad)
- [noCache](../wiki/v1-DynamicsWebApi.BatchRequest#nocache)
- [timeout](../wiki/v1-DynamicsWebApi.BatchRequest#timeout)
- [token](../wiki/v1-DynamicsWebApi.BatchRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[RequestBase](../wiki/v1-DynamicsWebApi.RequestBase).[async](../wiki/v1-DynamicsWebApi.RequestBase#async)

___

### continueOnError

• `Optional` **continueOnError**: `boolean`

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[RequestBase](../wiki/v1-DynamicsWebApi.RequestBase).[impersonate](../wiki/v1-DynamicsWebApi.RequestBase#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[RequestBase](../wiki/v1-DynamicsWebApi.RequestBase).[impersonateAAD](../wiki/v1-DynamicsWebApi.RequestBase#impersonateaad)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[RequestBase](../wiki/v1-DynamicsWebApi.RequestBase).[noCache](../wiki/v1-DynamicsWebApi.RequestBase#nocache)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[RequestBase](../wiki/v1-DynamicsWebApi.RequestBase).[timeout](../wiki/v1-DynamicsWebApi.RequestBase#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[RequestBase](../wiki/v1-DynamicsWebApi.RequestBase).[token](../wiki/v1-DynamicsWebApi.RequestBase#token)
