# Interface: Request

## Hierarchy

- [`BaseRequest`](../wiki/BaseRequest)

  ↳ **`Request`**

  ↳↳ [`CRUDRequest`](../wiki/CRUDRequest)

  ↳↳ [`CountRequest`](../wiki/CountRequest)

  ↳↳ [`FetchAllRequest`](../wiki/FetchAllRequest)

  ↳↳ [`RetrieveMultipleRequest`](../wiki/RetrieveMultipleRequest)

  ↳↳ [`AssociateRequest`](../wiki/AssociateRequest)

  ↳↳ [`AssociateSingleValuedRequest`](../wiki/AssociateSingleValuedRequest)

  ↳↳ [`DisassociateRequest`](../wiki/DisassociateRequest)

  ↳↳ [`DisassociateSingleValuedRequest`](../wiki/DisassociateSingleValuedRequest)

  ↳↳ [`BoundFunctionRequest`](../wiki/BoundFunctionRequest)

  ↳↳ [`BoundActionRequest`](../wiki/BoundActionRequest)

## Table of contents

### Properties

- [async](../wiki/Request#async)
- [collection](../wiki/Request#collection)
- [headers](../wiki/Request#headers)
- [impersonate](../wiki/Request#impersonate)
- [impersonateAAD](../wiki/Request#impersonateaad)
- [inChangeSet](../wiki/Request#inchangeset)
- [noCache](../wiki/Request#nocache)
- [queryParams](../wiki/Request#queryparams)
- [signal](../wiki/Request#signal)
- [timeout](../wiki/Request#timeout)
- [token](../wiki/Request#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[BaseRequest](../wiki/BaseRequest).[async](../wiki/BaseRequest#async)

___

### collection

• `Optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[BaseRequest](../wiki/BaseRequest).[headers](../wiki/BaseRequest#headers)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[BaseRequest](../wiki/BaseRequest).[impersonate](../wiki/BaseRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[BaseRequest](../wiki/BaseRequest).[impersonateAAD](../wiki/BaseRequest#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[BaseRequest](../wiki/BaseRequest).[inChangeSet](../wiki/BaseRequest#inchangeset)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[BaseRequest](../wiki/BaseRequest).[noCache](../wiki/BaseRequest#nocache)

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[BaseRequest](../wiki/BaseRequest).[queryParams](../wiki/BaseRequest#queryparams)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[BaseRequest](../wiki/BaseRequest).[signal](../wiki/BaseRequest#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[BaseRequest](../wiki/BaseRequest).[timeout](../wiki/BaseRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[BaseRequest](../wiki/BaseRequest).[token](../wiki/BaseRequest#token)
