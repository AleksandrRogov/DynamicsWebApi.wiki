# Interface: UpdateRequest<T\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

## Hierarchy

- [`UpdateRequestBase`](../wiki/UpdateRequestBase)<`T`\>

  ↳ **`UpdateRequest`**

## Table of contents

### Properties

- [async](../wiki/UpdateRequest#async)
- [bypassCustomPluginExecution](../wiki/UpdateRequest#bypasscustompluginexecution)
- [collection](../wiki/UpdateRequest#collection)
- [contentId](../wiki/UpdateRequest#contentid)
- [data](../wiki/UpdateRequest#data)
- [duplicateDetection](../wiki/UpdateRequest#duplicatedetection)
- [expand](../wiki/UpdateRequest#expand)
- [headers](../wiki/UpdateRequest#headers)
- [ifmatch](../wiki/UpdateRequest#ifmatch)
- [impersonate](../wiki/UpdateRequest#impersonate)
- [impersonateAAD](../wiki/UpdateRequest#impersonateaad)
- [inChangeSet](../wiki/UpdateRequest#inchangeset)
- [includeAnnotations](../wiki/UpdateRequest#includeannotations)
- [key](../wiki/UpdateRequest#key)
- [mergeLabels](../wiki/UpdateRequest#mergelabels)
- [metadataAttributeType](../wiki/UpdateRequest#metadataattributetype)
- [navigationProperty](../wiki/UpdateRequest#navigationproperty)
- [navigationPropertyKey](../wiki/UpdateRequest#navigationpropertykey)
- [noCache](../wiki/UpdateRequest#nocache)
- [partitionId](../wiki/UpdateRequest#partitionid)
- [queryParams](../wiki/UpdateRequest#queryparams)
- [returnRepresentation](../wiki/UpdateRequest#returnrepresentation)
- [select](../wiki/UpdateRequest#select)
- [signal](../wiki/UpdateRequest#signal)
- [timeout](../wiki/UpdateRequest#timeout)
- [token](../wiki/UpdateRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[async](../wiki/UpdateRequestBase#async)

___

### bypassCustomPluginExecution

• `Optional` **bypassCustomPluginExecution**: `boolean`

If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[bypassCustomPluginExecution](../wiki/UpdateRequestBase#bypasscustompluginexecution)

___

### collection

• `Optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[collection](../wiki/UpdateRequestBase#collection)

___

### contentId

• `Optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[contentId](../wiki/UpdateRequestBase#contentid)

___

### data

• `Optional` **data**: `T`

A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties).

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[data](../wiki/UpdateRequestBase#data)

___

### duplicateDetection

• `Optional` **duplicateDetection**: `boolean`

Web API v9+ only! Boolean that enables duplicate detection.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[duplicateDetection](../wiki/UpdateRequestBase#duplicatedetection)

___

### expand

• `Optional` **expand**: [`Expand`](../wiki/Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[expand](../wiki/UpdateRequestBase#expand)

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[headers](../wiki/UpdateRequestBase#headers)

___

### ifmatch

• `Optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[ifmatch](../wiki/UpdateRequestBase#ifmatch)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[impersonate](../wiki/UpdateRequestBase#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[impersonateAAD](../wiki/UpdateRequestBase#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[inChangeSet](../wiki/UpdateRequestBase#inchangeset)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[includeAnnotations](../wiki/UpdateRequestBase#includeannotations)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[key](../wiki/UpdateRequestBase#key)

___

### mergeLabels

• `Optional` **mergeLabels**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'MSCRM.MergeLabels: true'. Default value is 'false'

___

### metadataAttributeType

• `Optional` **metadataAttributeType**: `string`

Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata).

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[metadataAttributeType](../wiki/UpdateRequestBase#metadataattributetype)

___

### navigationProperty

• `Optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property.Useful when needed to retrieve information about a related record in a single request.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[navigationProperty](../wiki/UpdateRequestBase#navigationproperty)

___

### navigationPropertyKey

• `Optional` **navigationPropertyKey**: `string`

A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[navigationPropertyKey](../wiki/UpdateRequestBase#navigationpropertykey)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[noCache](../wiki/UpdateRequestBase#nocache)

___

### partitionId

• `Optional` **partitionId**: `string`

A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[partitionId](../wiki/UpdateRequestBase#partitionid)

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[queryParams](../wiki/UpdateRequestBase#queryparams)

___

### returnRepresentation

• `Optional` **returnRepresentation**: `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[returnRepresentation](../wiki/UpdateRequestBase#returnrepresentation)

___

### select

• `Optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[select](../wiki/UpdateRequestBase#select)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[signal](../wiki/UpdateRequestBase#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[timeout](../wiki/UpdateRequestBase#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[UpdateRequestBase](../wiki/UpdateRequestBase).[token](../wiki/UpdateRequestBase#token)
