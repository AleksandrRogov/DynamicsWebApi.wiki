# Interface: UpdateRequest<T\>

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).UpdateRequest

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

## Hierarchy

- [`UpdateRequestBase`](../wiki/v1-DynamicsWebApi.UpdateRequestBase)<`T`\>

  ↳ **`UpdateRequest`**

## Table of contents

### Properties

- [async](../wiki/v1-DynamicsWebApi.UpdateRequest#async)
- [bypassCustomPluginExecution](../wiki/v1-DynamicsWebApi.UpdateRequest#bypasscustompluginexecution)
- [collection](../wiki/v1-DynamicsWebApi.UpdateRequest#collection)
- [contentId](../wiki/v1-DynamicsWebApi.UpdateRequest#contentid)
- [data](../wiki/v1-DynamicsWebApi.UpdateRequest#data)
- [duplicateDetection](../wiki/v1-DynamicsWebApi.UpdateRequest#duplicatedetection)
- [entity](../wiki/v1-DynamicsWebApi.UpdateRequest#entity)
- [expand](../wiki/v1-DynamicsWebApi.UpdateRequest#expand)
- [id](../wiki/v1-DynamicsWebApi.UpdateRequest#id)
- [ifmatch](../wiki/v1-DynamicsWebApi.UpdateRequest#ifmatch)
- [impersonate](../wiki/v1-DynamicsWebApi.UpdateRequest#impersonate)
- [impersonateAAD](../wiki/v1-DynamicsWebApi.UpdateRequest#impersonateaad)
- [includeAnnotations](../wiki/v1-DynamicsWebApi.UpdateRequest#includeannotations)
- [key](../wiki/v1-DynamicsWebApi.UpdateRequest#key)
- [mergeLabels](../wiki/v1-DynamicsWebApi.UpdateRequest#mergelabels)
- [metadataAttributeType](../wiki/v1-DynamicsWebApi.UpdateRequest#metadataattributetype)
- [navigationProperty](../wiki/v1-DynamicsWebApi.UpdateRequest#navigationproperty)
- [navigationPropertyKey](../wiki/v1-DynamicsWebApi.UpdateRequest#navigationpropertykey)
- [noCache](../wiki/v1-DynamicsWebApi.UpdateRequest#nocache)
- [partitionId](../wiki/v1-DynamicsWebApi.UpdateRequest#partitionid)
- [returnRepresentation](../wiki/v1-DynamicsWebApi.UpdateRequest#returnrepresentation)
- [select](../wiki/v1-DynamicsWebApi.UpdateRequest#select)
- [skipNameCheck](../wiki/v1-DynamicsWebApi.UpdateRequest#skipnamecheck)
- [timeout](../wiki/v1-DynamicsWebApi.UpdateRequest#timeout)
- [token](../wiki/v1-DynamicsWebApi.UpdateRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[async](../wiki/v1-DynamicsWebApi.UpdateRequestBase#async)

___

### bypassCustomPluginExecution

• `Optional` **bypassCustomPluginExecution**: `boolean`

v.1.7.5+ If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[bypassCustomPluginExecution](../wiki/v1-DynamicsWebApi.UpdateRequestBase#bypasscustompluginexecution)

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[collection](../wiki/v1-DynamicsWebApi.UpdateRequestBase#collection)

___

### contentId

• `Optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[contentId](../wiki/v1-DynamicsWebApi.UpdateRequestBase#contentid)

___

### data

• `Optional` **data**: `T`

A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties).

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[data](../wiki/v1-DynamicsWebApi.UpdateRequestBase#data)

___

### duplicateDetection

• `Optional` **duplicateDetection**: `boolean`

v.1.3.4+ Web API v9+ only! Boolean that enables duplicate detection.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[duplicateDetection](../wiki/v1-DynamicsWebApi.UpdateRequestBase#duplicatedetection)

___

### entity

• `Optional` **entity**: `T`

**`Deprecated`**

use "data" instead

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[entity](../wiki/v1-DynamicsWebApi.UpdateRequestBase#entity)

___

### expand

• `Optional` **expand**: [`Expand`](../wiki/v1-DynamicsWebApi.Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[expand](../wiki/v1-DynamicsWebApi.UpdateRequestBase#expand)

___

### id

• `Optional` **id**: `string`

**`Deprecated`**

Use "key" instead. A String representing the Primary Key(GUID) of the record.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[id](../wiki/v1-DynamicsWebApi.UpdateRequestBase#id)

___

### ifmatch

• `Optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[ifmatch](../wiki/v1-DynamicsWebApi.UpdateRequestBase#ifmatch)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[impersonate](../wiki/v1-DynamicsWebApi.UpdateRequestBase#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[impersonateAAD](../wiki/v1-DynamicsWebApi.UpdateRequestBase#impersonateaad)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[includeAnnotations](../wiki/v1-DynamicsWebApi.UpdateRequestBase#includeannotations)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[key](../wiki/v1-DynamicsWebApi.UpdateRequestBase#key)

___

### mergeLabels

• `Optional` **mergeLabels**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'MSCRM.MergeLabels: true'. Default value is 'false'

___

### metadataAttributeType

• `Optional` **metadataAttributeType**: `string`

v.1.4.3 + Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata).

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[metadataAttributeType](../wiki/v1-DynamicsWebApi.UpdateRequestBase#metadataattributetype)

___

### navigationProperty

• `Optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property. Useful when needed to retrieve information about a related record in a single request.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[navigationProperty](../wiki/v1-DynamicsWebApi.UpdateRequestBase#navigationproperty)

___

### navigationPropertyKey

• `Optional` **navigationPropertyKey**: `string`

v.1.4.3 + A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[navigationPropertyKey](../wiki/v1-DynamicsWebApi.UpdateRequestBase#navigationpropertykey)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[noCache](../wiki/v1-DynamicsWebApi.UpdateRequestBase#nocache)

___

### partitionId

• `Optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[partitionId](../wiki/v1-DynamicsWebApi.UpdateRequestBase#partitionid)

___

### returnRepresentation

• `Optional` **returnRepresentation**: `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[returnRepresentation](../wiki/v1-DynamicsWebApi.UpdateRequestBase#returnrepresentation)

___

### select

• `Optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[select](../wiki/v1-DynamicsWebApi.UpdateRequestBase#select)

___

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[skipNameCheck](../wiki/v1-DynamicsWebApi.UpdateRequestBase#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[timeout](../wiki/v1-DynamicsWebApi.UpdateRequestBase#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[UpdateRequestBase](../wiki/v1-DynamicsWebApi.UpdateRequestBase).[token](../wiki/v1-DynamicsWebApi.UpdateRequestBase#token)
