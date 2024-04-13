# Interface: UpdateRequestBase<T\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

## Hierarchy

- [`CRUDRequest`](../wiki/CRUDRequest)

  ↳ **`UpdateRequestBase`**

  ↳↳ [`UpdateRequest`](../wiki/UpdateRequest)

  ↳↳ [`UpsertRequest`](../wiki/UpsertRequest)

## Table of contents

### Properties

- [async](../wiki/UpdateRequestBase#async)
- [bypassCustomPluginExecution](../wiki/UpdateRequestBase#bypasscustompluginexecution)
- [collection](../wiki/UpdateRequestBase#collection)
- [contentId](../wiki/UpdateRequestBase#contentid)
- [data](../wiki/UpdateRequestBase#data)
- [duplicateDetection](../wiki/UpdateRequestBase#duplicatedetection)
- [expand](../wiki/UpdateRequestBase#expand)
- [headers](../wiki/UpdateRequestBase#headers)
- [ifmatch](../wiki/UpdateRequestBase#ifmatch)
- [impersonate](../wiki/UpdateRequestBase#impersonate)
- [impersonateAAD](../wiki/UpdateRequestBase#impersonateaad)
- [inChangeSet](../wiki/UpdateRequestBase#inchangeset)
- [includeAnnotations](../wiki/UpdateRequestBase#includeannotations)
- [key](../wiki/UpdateRequestBase#key)
- [metadataAttributeType](../wiki/UpdateRequestBase#metadataattributetype)
- [navigationProperty](../wiki/UpdateRequestBase#navigationproperty)
- [navigationPropertyKey](../wiki/UpdateRequestBase#navigationpropertykey)
- [noCache](../wiki/UpdateRequestBase#nocache)
- [partitionId](../wiki/UpdateRequestBase#partitionid)
- [queryParams](../wiki/UpdateRequestBase#queryparams)
- [returnRepresentation](../wiki/UpdateRequestBase#returnrepresentation)
- [select](../wiki/UpdateRequestBase#select)
- [signal](../wiki/UpdateRequestBase#signal)
- [timeout](../wiki/UpdateRequestBase#timeout)
- [token](../wiki/UpdateRequestBase#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[async](../wiki/CRUDRequest#async)

___

### bypassCustomPluginExecution

• `Optional` **bypassCustomPluginExecution**: `boolean`

If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

___

### collection

• `Optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[collection](../wiki/CRUDRequest#collection)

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

• `Optional` **expand**: [`Expand`](../wiki/Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[headers](../wiki/CRUDRequest#headers)

___

### ifmatch

• `Optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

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

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[key](../wiki/CRUDRequest#key)

___

### metadataAttributeType

• `Optional` **metadataAttributeType**: `string`

Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata).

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

[CRUDRequest](../wiki/CRUDRequest).[noCache](../wiki/CRUDRequest#nocache)

___

### partitionId

• `Optional` **partitionId**: `string`

A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[queryParams](../wiki/CRUDRequest#queryparams)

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
