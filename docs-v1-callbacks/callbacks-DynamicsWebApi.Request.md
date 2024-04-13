# Interface: Request

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).Request

## Hierarchy

- [`RequestBase`](../wiki/callbacks-DynamicsWebApi.RequestBase)

  ↳ **`Request`**

  ↳↳ [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.CRUDRequest)

  ↳↳ [`RetrieveMultipleRequest`](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest)

## Table of contents

### Properties

- [async](../wiki/callbacks-DynamicsWebApi.Request#async)
- [collection](../wiki/callbacks-DynamicsWebApi.Request#collection)
- [impersonate](../wiki/callbacks-DynamicsWebApi.Request#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.Request#impersonateaad)
- [noCache](../wiki/callbacks-DynamicsWebApi.Request#nocache)
- [skipNameCheck](../wiki/callbacks-DynamicsWebApi.Request#skipnamecheck)
- [timeout](../wiki/callbacks-DynamicsWebApi.Request#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.Request#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[RequestBase](../wiki/callbacks-DynamicsWebApi.RequestBase).[async](../wiki/callbacks-DynamicsWebApi.RequestBase#async)

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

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

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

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
