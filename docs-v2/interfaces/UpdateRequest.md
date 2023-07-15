[dynamics-web-api](../v2-dynamics-web-api.md) / UpdateRequest

# Interface: UpdateRequest<T\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

## Hierarchy

- [`UpdateRequestBase`](UpdateRequestBase.md)<`T`\>

  ↳ **`UpdateRequest`**

## Table of contents

### Properties

- [async](UpdateRequest.md#async)
- [bypassCustomPluginExecution](UpdateRequest.md#bypasscustompluginexecution)
- [collection](UpdateRequest.md#collection)
- [contentId](UpdateRequest.md#contentid)
- [data](UpdateRequest.md#data)
- [duplicateDetection](UpdateRequest.md#duplicatedetection)
- [expand](UpdateRequest.md#expand)
- [ifmatch](UpdateRequest.md#ifmatch)
- [impersonate](UpdateRequest.md#impersonate)
- [impersonateAAD](UpdateRequest.md#impersonateaad)
- [inChangeSet](UpdateRequest.md#inchangeset)
- [includeAnnotations](UpdateRequest.md#includeannotations)
- [key](UpdateRequest.md#key)
- [mergeLabels](UpdateRequest.md#mergelabels)
- [metadataAttributeType](UpdateRequest.md#metadataattributetype)
- [navigationProperty](UpdateRequest.md#navigationproperty)
- [navigationPropertyKey](UpdateRequest.md#navigationpropertykey)
- [noCache](UpdateRequest.md#nocache)
- [partitionId](UpdateRequest.md#partitionid)
- [returnRepresentation](UpdateRequest.md#returnrepresentation)
- [select](UpdateRequest.md#select)
- [signal](UpdateRequest.md#signal)
- [timeout](UpdateRequest.md#timeout)
- [token](UpdateRequest.md#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[async](UpdateRequestBase.md#async)

___

### bypassCustomPluginExecution

• `Optional` **bypassCustomPluginExecution**: `boolean`

v.1.7.5+ If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[bypassCustomPluginExecution](UpdateRequestBase.md#bypasscustompluginexecution)

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[collection](UpdateRequestBase.md#collection)

___

### contentId

• `Optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[contentId](UpdateRequestBase.md#contentid)

___

### data

• `Optional` **data**: `T`

A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties).

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[data](UpdateRequestBase.md#data)

___

### duplicateDetection

• `Optional` **duplicateDetection**: `boolean`

Web API v9+ only! Boolean that enables duplicate detection.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[duplicateDetection](UpdateRequestBase.md#duplicatedetection)

___

### expand

• `Optional` **expand**: [`Expand`](Expand.md)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[expand](UpdateRequestBase.md#expand)

___

### ifmatch

• `Optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[ifmatch](UpdateRequestBase.md#ifmatch)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[impersonate](UpdateRequestBase.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[impersonateAAD](UpdateRequestBase.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[inChangeSet](UpdateRequestBase.md#inchangeset)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[includeAnnotations](UpdateRequestBase.md#includeannotations)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[key](UpdateRequestBase.md#key)

___

### mergeLabels

• `Optional` **mergeLabels**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'MSCRM.MergeLabels: true'. Default value is 'false'

___

### metadataAttributeType

• `Optional` **metadataAttributeType**: `string`

Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata).

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[metadataAttributeType](UpdateRequestBase.md#metadataattributetype)

___

### navigationProperty

• `Optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property.Useful when needed to retrieve information about a related record in a single request.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[navigationProperty](UpdateRequestBase.md#navigationproperty)

___

### navigationPropertyKey

• `Optional` **navigationPropertyKey**: `string`

A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[navigationPropertyKey](UpdateRequestBase.md#navigationpropertykey)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[noCache](UpdateRequestBase.md#nocache)

___

### partitionId

• `Optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[partitionId](UpdateRequestBase.md#partitionid)

___

### returnRepresentation

• `Optional` **returnRepresentation**: `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[returnRepresentation](UpdateRequestBase.md#returnrepresentation)

___

### select

• `Optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[select](UpdateRequestBase.md#select)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[signal](UpdateRequestBase.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[timeout](UpdateRequestBase.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[UpdateRequestBase](UpdateRequestBase.md).[token](UpdateRequestBase.md#token)
