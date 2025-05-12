[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / RetrieveRequest

# Interface: RetrieveRequest

## Extends

- [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`async`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#async)

***

### collection?

> `optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`collection`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#collection)

***

### expand?

> `optional` **expand**: [`Expand`](../wiki/callbacks-DynamicsWebApi.Interface.Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

***

### ~~id?~~

> `optional` **id**: `string`

#### Deprecated

Use "key" instead. A String representing the Primary Key(GUID) of the record.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`id`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#id)

***

### ifmatch?

> `optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

***

### ifnonematch?

> `optional` **ifnonematch**: `string`

Sets If-None-Match header value that enables to use conditional retrieval in applicable requests.

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`impersonate`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`impersonateAAD`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#impersonateaad)

***

### includeAnnotations?

> `optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

***

### key?

> `optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`key`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#key)

***

### metadataAttributeType?

> `optional` **metadataAttributeType**: `string`

v.1.4.3 + Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata).

***

### navigationProperty?

> `optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property.Useful when needed to retrieve information about a related record in a single request.

***

### navigationPropertyKey?

> `optional` **navigationPropertyKey**: `string`

v.1.4.3 + A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`noCache`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#nocache)

***

### partitionId?

> `optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

***

### savedQuery?

> `optional` **savedQuery**: `string`

A String representing the GUID value of the saved query.

***

### select?

> `optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

***

### skipNameCheck?

> `optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`skipNameCheck`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#skipnamecheck)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`timeout`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`token`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#token)

***

### userQuery?

> `optional` **userQuery**: `string`

A String representing the GUID value of the user query.
