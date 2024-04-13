# Interface: UpdateGlobalOptionSetRequest

## Hierarchy

- [`CreateRelationshipRequest`](../wiki/CreateRelationshipRequest)

  ↳ **`UpdateGlobalOptionSetRequest`**

## Table of contents

### Properties

- [async](../wiki/UpdateGlobalOptionSetRequest#async)
- [castType](../wiki/UpdateGlobalOptionSetRequest#casttype)
- [data](../wiki/UpdateGlobalOptionSetRequest#data)
- [headers](../wiki/UpdateGlobalOptionSetRequest#headers)
- [impersonate](../wiki/UpdateGlobalOptionSetRequest#impersonate)
- [impersonateAAD](../wiki/UpdateGlobalOptionSetRequest#impersonateaad)
- [inChangeSet](../wiki/UpdateGlobalOptionSetRequest#inchangeset)
- [mergeLabels](../wiki/UpdateGlobalOptionSetRequest#mergelabels)
- [noCache](../wiki/UpdateGlobalOptionSetRequest#nocache)
- [queryParams](../wiki/UpdateGlobalOptionSetRequest#queryparams)
- [signal](../wiki/UpdateGlobalOptionSetRequest#signal)
- [timeout](../wiki/UpdateGlobalOptionSetRequest#timeout)
- [token](../wiki/UpdateGlobalOptionSetRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[async](../wiki/CreateRelationshipRequest#async)

___

### castType

• `Optional` **castType**: `string`

Use this parameter to cast the Global Option Set metadata to a specific type.

___

### data

• **data**: `any`

Relationship Definition.

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[data](../wiki/CreateRelationshipRequest#data)

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[headers](../wiki/CreateRelationshipRequest#headers)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[impersonate](../wiki/CreateRelationshipRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[impersonateAAD](../wiki/CreateRelationshipRequest#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[inChangeSet](../wiki/CreateRelationshipRequest#inchangeset)

___

### mergeLabels

• `Optional` **mergeLabels**: `boolean`

Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false.

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[noCache](../wiki/CreateRelationshipRequest#nocache)

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[queryParams](../wiki/CreateRelationshipRequest#queryparams)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[signal](../wiki/CreateRelationshipRequest#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[timeout](../wiki/CreateRelationshipRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CreateRelationshipRequest](../wiki/CreateRelationshipRequest).[token](../wiki/CreateRelationshipRequest#token)
