# Interface: UpdateRequestBase<T\>

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).UpdateRequestBase

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

## Hierarchy

- [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.CRUDRequest)

  ↳ **`UpdateRequestBase`**

  ↳↳ [`UpdateRequest`](../wiki/callbacks-DynamicsWebApi.UpdateRequest)

  ↳↳ [`UpsertRequest`](../wiki/callbacks-DynamicsWebApi.UpsertRequest)

## Table of contents

### Properties

- [async](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#async)
- [bypassCustomPluginExecution](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#bypasscustompluginexecution)
- [collection](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#collection)
- [contentId](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#contentid)
- [data](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#data)
- [duplicateDetection](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#duplicatedetection)
- [entity](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#entity)
- [expand](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#expand)
- [id](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#id)
- [ifmatch](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#ifmatch)
- [impersonate](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#impersonateaad)
- [includeAnnotations](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#includeannotations)
- [key](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#key)
- [metadataAttributeType](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#metadataattributetype)
- [navigationProperty](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#navigationproperty)
- [navigationPropertyKey](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#navigationpropertykey)
- [noCache](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#nocache)
- [partitionId](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#partitionid)
- [returnRepresentation](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#returnrepresentation)
- [select](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#select)
- [skipNameCheck](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#skipnamecheck)
- [timeout](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[async](../wiki/callbacks-DynamicsWebApi.CRUDRequest#async)

___

### bypassCustomPluginExecution

• `Optional` **bypassCustomPluginExecution**: `boolean`

v.1.7.5+ If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[collection](../wiki/callbacks-DynamicsWebApi.CRUDRequest#collection)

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

v.1.3.4+ Web API v9+ only! Boolean that enables duplicate detection.

___

### entity

• `Optional` **entity**: `T`

**`Deprecated`**

use "data" instead

___

### expand

• `Optional` **expand**: [`Expand`](../wiki/callbacks-DynamicsWebApi.Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___

### id

• `Optional` **id**: `string`

**`Deprecated`**

Use "key" instead. A String representing the Primary Key(GUID) of the record.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[id](../wiki/callbacks-DynamicsWebApi.CRUDRequest#id)

___

### ifmatch

• `Optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[impersonate](../wiki/callbacks-DynamicsWebApi.CRUDRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[impersonateAAD](../wiki/callbacks-DynamicsWebApi.CRUDRequest#impersonateaad)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[key](../wiki/callbacks-DynamicsWebApi.CRUDRequest#key)

___

### metadataAttributeType

• `Optional` **metadataAttributeType**: `string`

v.1.4.3 + Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata).

___

### navigationProperty

• `Optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property. Useful when needed to retrieve information about a related record in a single request.

___

### navigationPropertyKey

• `Optional` **navigationPropertyKey**: `string`

v.1.4.3 + A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[noCache](../wiki/callbacks-DynamicsWebApi.CRUDRequest#nocache)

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

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[skipNameCheck](../wiki/callbacks-DynamicsWebApi.CRUDRequest#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[timeout](../wiki/callbacks-DynamicsWebApi.CRUDRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[token](../wiki/callbacks-DynamicsWebApi.CRUDRequest#token)
