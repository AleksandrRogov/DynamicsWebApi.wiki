# Interface: CreateRequest<T\>

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).CreateRequest

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

## Hierarchy

- [`CRUDRequest`](../wiki/v1-DynamicsWebApi.CRUDRequest)

  ↳ **`CreateRequest`**

## Table of contents

### Properties

- [async](../wiki/v1-DynamicsWebApi.CreateRequest#async)
- [bypassCustomPluginExecution](../wiki/v1-DynamicsWebApi.CreateRequest#bypasscustompluginexecution)
- [collection](../wiki/v1-DynamicsWebApi.CreateRequest#collection)
- [contentId](../wiki/v1-DynamicsWebApi.CreateRequest#contentid)
- [data](../wiki/v1-DynamicsWebApi.CreateRequest#data)
- [duplicateDetection](../wiki/v1-DynamicsWebApi.CreateRequest#duplicatedetection)
- [entity](../wiki/v1-DynamicsWebApi.CreateRequest#entity)
- [expand](../wiki/v1-DynamicsWebApi.CreateRequest#expand)
- [id](../wiki/v1-DynamicsWebApi.CreateRequest#id)
- [impersonate](../wiki/v1-DynamicsWebApi.CreateRequest#impersonate)
- [impersonateAAD](../wiki/v1-DynamicsWebApi.CreateRequest#impersonateaad)
- [includeAnnotations](../wiki/v1-DynamicsWebApi.CreateRequest#includeannotations)
- [key](../wiki/v1-DynamicsWebApi.CreateRequest#key)
- [navigationProperty](../wiki/v1-DynamicsWebApi.CreateRequest#navigationproperty)
- [navigationPropertyKey](../wiki/v1-DynamicsWebApi.CreateRequest#navigationpropertykey)
- [noCache](../wiki/v1-DynamicsWebApi.CreateRequest#nocache)
- [partitionId](../wiki/v1-DynamicsWebApi.CreateRequest#partitionid)
- [returnRepresentation](../wiki/v1-DynamicsWebApi.CreateRequest#returnrepresentation)
- [select](../wiki/v1-DynamicsWebApi.CreateRequest#select)
- [skipNameCheck](../wiki/v1-DynamicsWebApi.CreateRequest#skipnamecheck)
- [timeout](../wiki/v1-DynamicsWebApi.CreateRequest#timeout)
- [token](../wiki/v1-DynamicsWebApi.CreateRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[async](../wiki/v1-DynamicsWebApi.CRUDRequest#async)

___

### bypassCustomPluginExecution

• `Optional` **bypassCustomPluginExecution**: `boolean`

v.1.7.5+ If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[collection](../wiki/v1-DynamicsWebApi.CRUDRequest#collection)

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

• `Optional` **expand**: [`Expand`](../wiki/v1-DynamicsWebApi.Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___

### id

• `Optional` **id**: `string`

**`Deprecated`**

Use "key" instead. A String representing the Primary Key(GUID) of the record.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[id](../wiki/v1-DynamicsWebApi.CRUDRequest#id)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[impersonate](../wiki/v1-DynamicsWebApi.CRUDRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[impersonateAAD](../wiki/v1-DynamicsWebApi.CRUDRequest#impersonateaad)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[key](../wiki/v1-DynamicsWebApi.CRUDRequest#key)

___

### navigationProperty

• `Optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property.Useful when needed to retrieve information about a related record in a single request.

___

### navigationPropertyKey

• `Optional` **navigationPropertyKey**: `string`

v.1.4.3 + A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[noCache](../wiki/v1-DynamicsWebApi.CRUDRequest#nocache)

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

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[skipNameCheck](../wiki/v1-DynamicsWebApi.CRUDRequest#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[timeout](../wiki/v1-DynamicsWebApi.CRUDRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[token](../wiki/v1-DynamicsWebApi.CRUDRequest#token)
