# Interface: UpdateRequest<T\>

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).UpdateRequest

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

## Hierarchy

- [`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase)<`T`\>

  ↳ **`UpdateRequest`**

## Table of contents

### Properties

- [async](../wiki/callbacks-DynamicsWebApi.UpdateRequest#async)
- [bypassCustomPluginExecution](../wiki/callbacks-DynamicsWebApi.UpdateRequest#bypasscustompluginexecution)
- [collection](../wiki/callbacks-DynamicsWebApi.UpdateRequest#collection)
- [contentId](../wiki/callbacks-DynamicsWebApi.UpdateRequest#contentid)
- [data](../wiki/callbacks-DynamicsWebApi.UpdateRequest#data)
- [duplicateDetection](../wiki/callbacks-DynamicsWebApi.UpdateRequest#duplicatedetection)
- [entity](../wiki/callbacks-DynamicsWebApi.UpdateRequest#entity)
- [expand](../wiki/callbacks-DynamicsWebApi.UpdateRequest#expand)
- [id](../wiki/callbacks-DynamicsWebApi.UpdateRequest#id)
- [ifmatch](../wiki/callbacks-DynamicsWebApi.UpdateRequest#ifmatch)
- [impersonate](../wiki/callbacks-DynamicsWebApi.UpdateRequest#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.UpdateRequest#impersonateaad)
- [includeAnnotations](../wiki/callbacks-DynamicsWebApi.UpdateRequest#includeannotations)
- [key](../wiki/callbacks-DynamicsWebApi.UpdateRequest#key)
- [mergeLabels](../wiki/callbacks-DynamicsWebApi.UpdateRequest#mergelabels)
- [metadataAttributeType](../wiki/callbacks-DynamicsWebApi.UpdateRequest#metadataattributetype)
- [navigationProperty](../wiki/callbacks-DynamicsWebApi.UpdateRequest#navigationproperty)
- [navigationPropertyKey](../wiki/callbacks-DynamicsWebApi.UpdateRequest#navigationpropertykey)
- [noCache](../wiki/callbacks-DynamicsWebApi.UpdateRequest#nocache)
- [partitionId](../wiki/callbacks-DynamicsWebApi.UpdateRequest#partitionid)
- [returnRepresentation](../wiki/callbacks-DynamicsWebApi.UpdateRequest#returnrepresentation)
- [select](../wiki/callbacks-DynamicsWebApi.UpdateRequest#select)
- [skipNameCheck](../wiki/callbacks-DynamicsWebApi.UpdateRequest#skipnamecheck)
- [timeout](../wiki/callbacks-DynamicsWebApi.UpdateRequest#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.UpdateRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[async](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#async)

___

### bypassCustomPluginExecution

• `Optional` **bypassCustomPluginExecution**: `boolean`

v.1.7.5+ If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[bypassCustomPluginExecution](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#bypasscustompluginexecution)

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[collection](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#collection)

___

### contentId

• `Optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[contentId](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#contentid)

___

### data

• `Optional` **data**: `T`

A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties).

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[data](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#data)

___

### duplicateDetection

• `Optional` **duplicateDetection**: `boolean`

v.1.3.4+ Web API v9+ only! Boolean that enables duplicate detection.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[duplicateDetection](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#duplicatedetection)

___

### entity

• `Optional` **entity**: `T`

**`Deprecated`**

use "data" instead

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[entity](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#entity)

___

### expand

• `Optional` **expand**: [`Expand`](../wiki/callbacks-DynamicsWebApi.Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[expand](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#expand)

___

### id

• `Optional` **id**: `string`

**`Deprecated`**

Use "key" instead. A String representing the Primary Key(GUID) of the record.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[id](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#id)

___

### ifmatch

• `Optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[ifmatch](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#ifmatch)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[impersonate](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[impersonateAAD](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#impersonateaad)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[includeAnnotations](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#includeannotations)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[key](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#key)

___

### mergeLabels

• `Optional` **mergeLabels**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'MSCRM.MergeLabels: true'. Default value is 'false'

___

### metadataAttributeType

• `Optional` **metadataAttributeType**: `string`

v.1.4.3 + Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata).

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[metadataAttributeType](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#metadataattributetype)

___

### navigationProperty

• `Optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property. Useful when needed to retrieve information about a related record in a single request.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[navigationProperty](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#navigationproperty)

___

### navigationPropertyKey

• `Optional` **navigationPropertyKey**: `string`

v.1.4.3 + A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[navigationPropertyKey](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#navigationpropertykey)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[noCache](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#nocache)

___

### partitionId

• `Optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[partitionId](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#partitionid)

___

### returnRepresentation

• `Optional` **returnRepresentation**: `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[returnRepresentation](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#returnrepresentation)

___

### select

• `Optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[select](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#select)

___

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[skipNameCheck](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[timeout](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[UpdateRequestBase](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase).[token](../wiki/callbacks-DynamicsWebApi.UpdateRequestBase#token)
