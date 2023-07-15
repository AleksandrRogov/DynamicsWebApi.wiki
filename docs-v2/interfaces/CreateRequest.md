[dynamics-web-api](../v2-dynamics-web-api.md) / CreateRequest

# Interface: CreateRequest<T\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

## Hierarchy

- [`CRUDRequest`](CRUDRequest.md)

  ↳ **`CreateRequest`**

## Table of contents

### Properties

- [async](CreateRequest.md#async)
- [bypassCustomPluginExecution](CreateRequest.md#bypasscustompluginexecution)
- [collection](CreateRequest.md#collection)
- [contentId](CreateRequest.md#contentid)
- [data](CreateRequest.md#data)
- [duplicateDetection](CreateRequest.md#duplicatedetection)
- [expand](CreateRequest.md#expand)
- [impersonate](CreateRequest.md#impersonate)
- [impersonateAAD](CreateRequest.md#impersonateaad)
- [inChangeSet](CreateRequest.md#inchangeset)
- [includeAnnotations](CreateRequest.md#includeannotations)
- [key](CreateRequest.md#key)
- [navigationProperty](CreateRequest.md#navigationproperty)
- [navigationPropertyKey](CreateRequest.md#navigationpropertykey)
- [noCache](CreateRequest.md#nocache)
- [partitionId](CreateRequest.md#partitionid)
- [returnRepresentation](CreateRequest.md#returnrepresentation)
- [select](CreateRequest.md#select)
- [signal](CreateRequest.md#signal)
- [timeout](CreateRequest.md#timeout)
- [token](CreateRequest.md#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](CRUDRequest.md).[async](CRUDRequest.md#async)

___

### bypassCustomPluginExecution

• `Optional` **bypassCustomPluginExecution**: `boolean`

v.1.7.5+ If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[collection](CRUDRequest.md#collection)

___

### contentId

• `Optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

___

### data

• `Optional` **data**: `T`

A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties).

___

### duplicateDetection

• `Optional` **duplicateDetection**: `boolean`

Web API v9+ only! Boolean that enables duplicate detection.

___

### expand

• `Optional` **expand**: [`Expand`](Expand.md)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[impersonate](CRUDRequest.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[impersonateAAD](CRUDRequest.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[inChangeSet](CRUDRequest.md#inchangeset)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](CRUDRequest.md).[key](CRUDRequest.md#key)

___

### navigationProperty

• `Optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property.Useful when needed to retrieve information about a related record in a single request.

___

### navigationPropertyKey

• `Optional` **navigationPropertyKey**: `string`

A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[noCache](CRUDRequest.md#nocache)

___

### partitionId

• `Optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

___

### returnRepresentation

• `Optional` **returnRepresentation**: `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

___

### select

• `Optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[signal](CRUDRequest.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[timeout](CRUDRequest.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[token](CRUDRequest.md#token)
