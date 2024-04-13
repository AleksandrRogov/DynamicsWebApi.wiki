# Interface: UpdateEntityRequest

## Hierarchy

- [`CRUDRequest`](../wiki/CRUDRequest)

  ↳ **`UpdateEntityRequest`**

## Table of contents

### Properties

- [async](../wiki/UpdateEntityRequest#async)
- [collection](../wiki/UpdateEntityRequest#collection)
- [data](../wiki/UpdateEntityRequest#data)
- [headers](../wiki/UpdateEntityRequest#headers)
- [impersonate](../wiki/UpdateEntityRequest#impersonate)
- [impersonateAAD](../wiki/UpdateEntityRequest#impersonateaad)
- [inChangeSet](../wiki/UpdateEntityRequest#inchangeset)
- [key](../wiki/UpdateEntityRequest#key)
- [mergeLabels](../wiki/UpdateEntityRequest#mergelabels)
- [noCache](../wiki/UpdateEntityRequest#nocache)
- [queryParams](../wiki/UpdateEntityRequest#queryparams)
- [signal](../wiki/UpdateEntityRequest#signal)
- [timeout](../wiki/UpdateEntityRequest#timeout)
- [token](../wiki/UpdateEntityRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[async](../wiki/CRUDRequest#async)

___

### collection

• `Optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[collection](../wiki/CRUDRequest#collection)

___

### data

• **data**: `any`

An object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties).

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[headers](../wiki/CRUDRequest#headers)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[impersonate](../wiki/CRUDRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[impersonateAAD](../wiki/CRUDRequest#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[inChangeSet](../wiki/CRUDRequest#inchangeset)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[key](../wiki/CRUDRequest#key)

___

### mergeLabels

• `Optional` **mergeLabels**: `boolean`

Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false.

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[noCache](../wiki/CRUDRequest#nocache)

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[queryParams](../wiki/CRUDRequest#queryparams)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[signal](../wiki/CRUDRequest#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[timeout](../wiki/CRUDRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[token](../wiki/CRUDRequest#token)
