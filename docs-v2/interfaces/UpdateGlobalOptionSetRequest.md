[dynamics-web-api](../v2-dynamics-web-api.md) / UpdateGlobalOptionSetRequest

# Interface: UpdateGlobalOptionSetRequest

## Hierarchy

- [`CreateRelationshipRequest`](CreateRelationshipRequest.md)

  ↳ **`UpdateGlobalOptionSetRequest`**

## Table of contents

### Properties

- [async](UpdateGlobalOptionSetRequest.md#async)
- [castType](UpdateGlobalOptionSetRequest.md#casttype)
- [data](UpdateGlobalOptionSetRequest.md#data)
- [impersonate](UpdateGlobalOptionSetRequest.md#impersonate)
- [impersonateAAD](UpdateGlobalOptionSetRequest.md#impersonateaad)
- [inChangeSet](UpdateGlobalOptionSetRequest.md#inchangeset)
- [mergeLabels](UpdateGlobalOptionSetRequest.md#mergelabels)
- [noCache](UpdateGlobalOptionSetRequest.md#nocache)
- [signal](UpdateGlobalOptionSetRequest.md#signal)
- [timeout](UpdateGlobalOptionSetRequest.md#timeout)
- [token](UpdateGlobalOptionSetRequest.md#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CreateRelationshipRequest](CreateRelationshipRequest.md).[async](CreateRelationshipRequest.md#async)

___

### castType

• `Optional` **castType**: `string`

Use this parameter to cast the Global Option Set metadata to a specific type.

___

### data

• **data**: `any`

Relationship Definition.

#### Inherited from

[CreateRelationshipRequest](CreateRelationshipRequest.md).[data](CreateRelationshipRequest.md#data)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[CreateRelationshipRequest](CreateRelationshipRequest.md).[impersonate](CreateRelationshipRequest.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[CreateRelationshipRequest](CreateRelationshipRequest.md).[impersonateAAD](CreateRelationshipRequest.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[CreateRelationshipRequest](CreateRelationshipRequest.md).[inChangeSet](CreateRelationshipRequest.md#inchangeset)

___

### mergeLabels

• `Optional` **mergeLabels**: `boolean`

Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false.

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CreateRelationshipRequest](CreateRelationshipRequest.md).[noCache](CreateRelationshipRequest.md#nocache)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[CreateRelationshipRequest](CreateRelationshipRequest.md).[signal](CreateRelationshipRequest.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CreateRelationshipRequest](CreateRelationshipRequest.md).[timeout](CreateRelationshipRequest.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CreateRelationshipRequest](CreateRelationshipRequest.md).[token](CreateRelationshipRequest.md#token)
