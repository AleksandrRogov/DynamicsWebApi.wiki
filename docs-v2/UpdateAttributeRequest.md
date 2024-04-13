# Interface: UpdateAttributeRequest

## Hierarchy

- [`CreateAttributeRequest`](../wiki/CreateAttributeRequest)

  ↳ **`UpdateAttributeRequest`**

## Table of contents

### Properties

- [async](../wiki/UpdateAttributeRequest#async)
- [castType](../wiki/UpdateAttributeRequest#casttype)
- [data](../wiki/UpdateAttributeRequest#data)
- [entityKey](../wiki/UpdateAttributeRequest#entitykey)
- [headers](../wiki/UpdateAttributeRequest#headers)
- [impersonate](../wiki/UpdateAttributeRequest#impersonate)
- [impersonateAAD](../wiki/UpdateAttributeRequest#impersonateaad)
- [inChangeSet](../wiki/UpdateAttributeRequest#inchangeset)
- [mergeLabels](../wiki/UpdateAttributeRequest#mergelabels)
- [noCache](../wiki/UpdateAttributeRequest#nocache)
- [queryParams](../wiki/UpdateAttributeRequest#queryparams)
- [signal](../wiki/UpdateAttributeRequest#signal)
- [timeout](../wiki/UpdateAttributeRequest#timeout)
- [token](../wiki/UpdateAttributeRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[async](../wiki/CreateAttributeRequest#async)

___

### castType

• `Optional` **castType**: `string`

Use this parameter to cast the Attribute to a specific type.

___

### data

• **data**: `any`

Attribute metadata object.

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[data](../wiki/CreateAttributeRequest#data)

___

### entityKey

• **entityKey**: `string`

An Entity MetadataId or Alternate Key (such as LogicalName).

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[entityKey](../wiki/CreateAttributeRequest#entitykey)

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[headers](../wiki/CreateAttributeRequest#headers)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[impersonate](../wiki/CreateAttributeRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[impersonateAAD](../wiki/CreateAttributeRequest#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[inChangeSet](../wiki/CreateAttributeRequest#inchangeset)

___

### mergeLabels

• `Optional` **mergeLabels**: `boolean`

Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false.

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[noCache](../wiki/CreateAttributeRequest#nocache)

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[queryParams](../wiki/CreateAttributeRequest#queryparams)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[signal](../wiki/CreateAttributeRequest#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[timeout](../wiki/CreateAttributeRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CreateAttributeRequest](../wiki/CreateAttributeRequest).[token](../wiki/CreateAttributeRequest#token)
