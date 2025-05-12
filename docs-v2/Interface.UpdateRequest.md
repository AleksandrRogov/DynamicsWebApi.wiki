[dynamics-web-api](../wiki/v2-dynamics-web-api) / UpdateRequest

# Interface: UpdateRequest\<T\>

## Extends

- [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase)\<`T`\>

## Type Parameters

### T

`T` = `any`

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`async`](../wiki/Interface.UpdateRequestBase#async)

***

### bypassCustomPluginExecution?

> `optional` **bypassCustomPluginExecution**: `boolean`

If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`bypassCustomPluginExecution`](../wiki/Interface.UpdateRequestBase#bypasscustompluginexecution)

***

### collection?

> `optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`collection`](../wiki/Interface.UpdateRequestBase#collection)

***

### contentId?

> `optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`contentId`](../wiki/Interface.UpdateRequestBase#contentid)

***

### data?

> `optional` **data**: `T`

A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties).

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`data`](../wiki/Interface.UpdateRequestBase#data)

***

### duplicateDetection?

> `optional` **duplicateDetection**: `boolean`

Web API v9+ only! Boolean that enables duplicate detection.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`duplicateDetection`](../wiki/Interface.UpdateRequestBase#duplicatedetection)

***

### expand?

> `optional` **expand**: [`Expand`](../wiki/Interface.Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`expand`](../wiki/Interface.UpdateRequestBase#expand)

***

### headers?

> `optional` **headers**: [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`headers`](../wiki/Interface.UpdateRequestBase#headers)

***

### ifmatch?

> `optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`ifmatch`](../wiki/Interface.UpdateRequestBase#ifmatch)

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header.
A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`impersonate`](../wiki/Interface.UpdateRequestBase#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`impersonateAAD`](../wiki/Interface.UpdateRequestBase#impersonateaad)

***

### inChangeSet?

> `optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only.
By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`inChangeSet`](../wiki/Interface.UpdateRequestBase#inchangeset)

***

### includeAnnotations?

> `optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`includeAnnotations`](../wiki/Interface.UpdateRequestBase#includeannotations)

***

### key?

> `optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`key`](../wiki/Interface.UpdateRequestBase#key)

***

### mergeLabels?

> `optional` **mergeLabels**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'MSCRM.MergeLabels: true'. Default value is 'false'

***

### metadataAttributeType?

> `optional` **metadataAttributeType**: `string`

Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata).

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`metadataAttributeType`](../wiki/Interface.UpdateRequestBase#metadataattributetype)

***

### navigationProperty?

> `optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property. Useful when needed to retrieve information about a related record in a single request.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`navigationProperty`](../wiki/Interface.UpdateRequestBase#navigationproperty)

***

### navigationPropertyKey?

> `optional` **navigationPropertyKey**: `string`

A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`navigationPropertyKey`](../wiki/Interface.UpdateRequestBase#navigationpropertykey)

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`noCache`](../wiki/Interface.UpdateRequestBase#nocache)

***

### partitionId?

> `optional` **partitionId**: `string`

A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`partitionId`](../wiki/Interface.UpdateRequestBase#partitionid)

***

### queryParams?

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`queryParams`](../wiki/Interface.UpdateRequestBase#queryparams)

***

### returnRepresentation?

> `optional` **returnRepresentation**: `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`returnRepresentation`](../wiki/Interface.UpdateRequestBase#returnrepresentation)

***

### select?

> `optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`select`](../wiki/Interface.UpdateRequestBase#select)

***

### signal?

> `optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`signal`](../wiki/Interface.UpdateRequestBase#signal)

***

### tag?

> `optional` **tag**: `string`

Use this parameter to include a shared variable value that is accessible within a plug-in.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`tag`](../wiki/Interface.UpdateRequestBase#tag)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`timeout`](../wiki/Interface.UpdateRequestBase#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`token`](../wiki/Interface.UpdateRequestBase#token)
