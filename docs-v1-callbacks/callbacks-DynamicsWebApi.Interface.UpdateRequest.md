[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / UpdateRequest

# Interface: UpdateRequest\<T\>

## Extends

- [`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase)\<`T`\>

## Type Parameters

### T

`T` = `any`

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`async`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#async)

***

### bypassCustomPluginExecution?

> `optional` **bypassCustomPluginExecution**: `boolean`

v.1.7.5+ If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`bypassCustomPluginExecution`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#bypasscustompluginexecution)

***

### collection?

> `optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`collection`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#collection)

***

### contentId?

> `optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`contentId`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#contentid)

***

### data?

> `optional` **data**: `T`

A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties).

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`data`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#data)

***

### duplicateDetection?

> `optional` **duplicateDetection**: `boolean`

v.1.3.4+ Web API v9+ only! Boolean that enables duplicate detection.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`duplicateDetection`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#duplicatedetection)

***

### ~~entity?~~

> `optional` **entity**: `T`

#### Deprecated

use "data" instead

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`entity`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#entity)

***

### expand?

> `optional` **expand**: [`Expand`](../wiki/callbacks-DynamicsWebApi.Interface.Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`expand`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#expand)

***

### ~~id?~~

> `optional` **id**: `string`

#### Deprecated

Use "key" instead. A String representing the Primary Key(GUID) of the record.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`id`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#id)

***

### ifmatch?

> `optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`ifmatch`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#ifmatch)

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`impersonate`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`impersonateAAD`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#impersonateaad)

***

### includeAnnotations?

> `optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`includeAnnotations`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#includeannotations)

***

### key?

> `optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`key`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#key)

***

### mergeLabels?

> `optional` **mergeLabels**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'MSCRM.MergeLabels: true'. Default value is 'false'

***

### metadataAttributeType?

> `optional` **metadataAttributeType**: `string`

v.1.4.3 + Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata).

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`metadataAttributeType`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#metadataattributetype)

***

### navigationProperty?

> `optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property. Useful when needed to retrieve information about a related record in a single request.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`navigationProperty`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#navigationproperty)

***

### navigationPropertyKey?

> `optional` **navigationPropertyKey**: `string`

v.1.4.3 + A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`navigationPropertyKey`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#navigationpropertykey)

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`noCache`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#nocache)

***

### partitionId?

> `optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`partitionId`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#partitionid)

***

### returnRepresentation?

> `optional` **returnRepresentation**: `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`returnRepresentation`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#returnrepresentation)

***

### select?

> `optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`select`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#select)

***

### skipNameCheck?

> `optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`skipNameCheck`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#skipnamecheck)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`timeout`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`UpdateRequestBase`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase).[`token`](../wiki/callbacks-DynamicsWebApi.Interface.UpdateRequestBase#token)
