[dynamics-web-api](../v2-dynamics-web-api.md) / UpdateAttributeRequest

# Interface: UpdateAttributeRequest

## Hierarchy

- [`CreateAttributeRequest`](CreateAttributeRequest.md)

  ↳ **`UpdateAttributeRequest`**

## Table of contents

### Properties

- [async](UpdateAttributeRequest.md#async)
- [castType](UpdateAttributeRequest.md#casttype)
- [data](UpdateAttributeRequest.md#data)
- [entityKey](UpdateAttributeRequest.md#entitykey)
- [impersonate](UpdateAttributeRequest.md#impersonate)
- [impersonateAAD](UpdateAttributeRequest.md#impersonateaad)
- [inChangeSet](UpdateAttributeRequest.md#inchangeset)
- [mergeLabels](UpdateAttributeRequest.md#mergelabels)
- [noCache](UpdateAttributeRequest.md#nocache)
- [signal](UpdateAttributeRequest.md#signal)
- [timeout](UpdateAttributeRequest.md#timeout)
- [token](UpdateAttributeRequest.md#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CreateAttributeRequest](CreateAttributeRequest.md).[async](CreateAttributeRequest.md#async)

___

### castType

• `Optional` **castType**: `string`

Use this parameter to cast the Attribute to a specific type.

___

### data

• **data**: `any`

Attribute metadata object.

#### Inherited from

[CreateAttributeRequest](CreateAttributeRequest.md).[data](CreateAttributeRequest.md#data)

___

### entityKey

• **entityKey**: `string`

An Entity MetadataId or Alternate Key (such as LogicalName).

#### Inherited from

[CreateAttributeRequest](CreateAttributeRequest.md).[entityKey](CreateAttributeRequest.md#entitykey)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[CreateAttributeRequest](CreateAttributeRequest.md).[impersonate](CreateAttributeRequest.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[CreateAttributeRequest](CreateAttributeRequest.md).[impersonateAAD](CreateAttributeRequest.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[CreateAttributeRequest](CreateAttributeRequest.md).[inChangeSet](CreateAttributeRequest.md#inchangeset)

___

### mergeLabels

• `Optional` **mergeLabels**: `boolean`

Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false.

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CreateAttributeRequest](CreateAttributeRequest.md).[noCache](CreateAttributeRequest.md#nocache)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[CreateAttributeRequest](CreateAttributeRequest.md).[signal](CreateAttributeRequest.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CreateAttributeRequest](CreateAttributeRequest.md).[timeout](CreateAttributeRequest.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CreateAttributeRequest](CreateAttributeRequest.md).[token](CreateAttributeRequest.md#token)
