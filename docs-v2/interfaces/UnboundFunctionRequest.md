[dynamics-web-api](../v2-dynamics-web-api.md) / UnboundFunctionRequest

# Interface: UnboundFunctionRequest

## Hierarchy

- [`BaseRequest`](BaseRequest.md)

  ↳ **`UnboundFunctionRequest`**

  ↳↳ [`BoundFunctionRequest`](BoundFunctionRequest.md)

## Table of contents

### Properties

- [async](UnboundFunctionRequest.md#async)
- [functionName](UnboundFunctionRequest.md#functionname)
- [impersonate](UnboundFunctionRequest.md#impersonate)
- [impersonateAAD](UnboundFunctionRequest.md#impersonateaad)
- [inChangeSet](UnboundFunctionRequest.md#inchangeset)
- [noCache](UnboundFunctionRequest.md#nocache)
- [parameters](UnboundFunctionRequest.md#parameters)
- [signal](UnboundFunctionRequest.md#signal)
- [timeout](UnboundFunctionRequest.md#timeout)
- [token](UnboundFunctionRequest.md#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[BaseRequest](BaseRequest.md).[async](BaseRequest.md#async)

___

### functionName

• **functionName**: `string`

Name of the function.

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[BaseRequest](BaseRequest.md).[impersonate](BaseRequest.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[BaseRequest](BaseRequest.md).[impersonateAAD](BaseRequest.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[BaseRequest](BaseRequest.md).[inChangeSet](BaseRequest.md#inchangeset)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[BaseRequest](BaseRequest.md).[noCache](BaseRequest.md#nocache)

___

### parameters

• `Optional` **parameters**: `any`

Function's input parameters. Example: { param1: "test", param2: 3 }.

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[BaseRequest](BaseRequest.md).[signal](BaseRequest.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[BaseRequest](BaseRequest.md).[timeout](BaseRequest.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[BaseRequest](BaseRequest.md).[token](BaseRequest.md#token)
