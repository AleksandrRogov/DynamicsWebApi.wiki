[dynamics-web-api](../v2-dynamics-web-api.md) / RetrieveGlobalOptionSetsRequest

# Interface: RetrieveGlobalOptionSetsRequest

## Hierarchy

- [`BaseRequest`](BaseRequest.md)

  ↳ **`RetrieveGlobalOptionSetsRequest`**

## Table of contents

### Properties

- [async](RetrieveGlobalOptionSetsRequest.md#async)
- [castType](RetrieveGlobalOptionSetsRequest.md#casttype)
- [expand](RetrieveGlobalOptionSetsRequest.md#expand)
- [filter](RetrieveGlobalOptionSetsRequest.md#filter)
- [impersonate](RetrieveGlobalOptionSetsRequest.md#impersonate)
- [impersonateAAD](RetrieveGlobalOptionSetsRequest.md#impersonateaad)
- [inChangeSet](RetrieveGlobalOptionSetsRequest.md#inchangeset)
- [noCache](RetrieveGlobalOptionSetsRequest.md#nocache)
- [select](RetrieveGlobalOptionSetsRequest.md#select)
- [signal](RetrieveGlobalOptionSetsRequest.md#signal)
- [timeout](RetrieveGlobalOptionSetsRequest.md#timeout)
- [token](RetrieveGlobalOptionSetsRequest.md#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[BaseRequest](BaseRequest.md).[async](BaseRequest.md#async)

___

### castType

• `Optional` **castType**: `string`

Use this parameter to cast the Global Option Set metadata to a specific type.

___

### expand

• `Optional` **expand**: [`Expand`](Expand.md)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___

### filter

• `Optional` **filter**: `string`

Use the $filter system query option to set criteria for which entities will be returned.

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

### select

• `Optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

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
