# Interface: RetrieveRequest

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).RetrieveRequest

## Hierarchy

- [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.CRUDRequest)

  ↳ **`RetrieveRequest`**

## Table of contents

### Properties

- [async](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#async)
- [collection](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#collection)
- [expand](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#expand)
- [id](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#id)
- [ifmatch](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#ifmatch)
- [ifnonematch](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#ifnonematch)
- [impersonate](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#impersonateaad)
- [includeAnnotations](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#includeannotations)
- [key](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#key)
- [metadataAttributeType](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#metadataattributetype)
- [navigationProperty](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#navigationproperty)
- [navigationPropertyKey](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#navigationpropertykey)
- [noCache](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#nocache)
- [partitionId](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#partitionid)
- [savedQuery](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#savedquery)
- [select](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#select)
- [skipNameCheck](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#skipnamecheck)
- [timeout](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#token)
- [userQuery](../wiki/callbacks-DynamicsWebApi.RetrieveRequest#userquery)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[async](../wiki/callbacks-DynamicsWebApi.CRUDRequest#async)

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[collection](../wiki/callbacks-DynamicsWebApi.CRUDRequest#collection)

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

### ifnonematch

• `Optional` **ifnonematch**: `string`

Sets If-None-Match header value that enables to use conditional retrieval in applicable requests.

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

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[noCache](../wiki/callbacks-DynamicsWebApi.CRUDRequest#nocache)

___

### partitionId

• `Optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

___

### savedQuery

• `Optional` **savedQuery**: `string`

A String representing the GUID value of the saved query.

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

___

### userQuery

• `Optional` **userQuery**: `string`

A String representing the GUID value of the user query.
