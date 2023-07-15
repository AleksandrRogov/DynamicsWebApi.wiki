[dynamics-web-api](../v2-dynamics-web-api.md) / RetrieveRequest

# Interface: RetrieveRequest

## Hierarchy

- [`CRUDRequest`](CRUDRequest.md)

  ↳ **`RetrieveRequest`**

## Table of contents

### Properties

- [async](RetrieveRequest.md#async)
- [collection](RetrieveRequest.md#collection)
- [expand](RetrieveRequest.md#expand)
- [ifmatch](RetrieveRequest.md#ifmatch)
- [ifnonematch](RetrieveRequest.md#ifnonematch)
- [impersonate](RetrieveRequest.md#impersonate)
- [impersonateAAD](RetrieveRequest.md#impersonateaad)
- [inChangeSet](RetrieveRequest.md#inchangeset)
- [includeAnnotations](RetrieveRequest.md#includeannotations)
- [key](RetrieveRequest.md#key)
- [metadataAttributeType](RetrieveRequest.md#metadataattributetype)
- [navigationProperty](RetrieveRequest.md#navigationproperty)
- [navigationPropertyKey](RetrieveRequest.md#navigationpropertykey)
- [noCache](RetrieveRequest.md#nocache)
- [partitionId](RetrieveRequest.md#partitionid)
- [savedQuery](RetrieveRequest.md#savedquery)
- [select](RetrieveRequest.md#select)
- [signal](RetrieveRequest.md#signal)
- [timeout](RetrieveRequest.md#timeout)
- [token](RetrieveRequest.md#token)
- [userQuery](RetrieveRequest.md#userquery)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](CRUDRequest.md).[async](CRUDRequest.md#async)

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[collection](CRUDRequest.md#collection)

___

### expand

• `Optional` **expand**: [`Expand`](Expand.md)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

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

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[impersonate](CRUDRequest.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[impersonateAAD](CRUDRequest.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[inChangeSet](CRUDRequest.md#inchangeset)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](CRUDRequest.md).[key](CRUDRequest.md#key)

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

[CRUDRequest](CRUDRequest.md).[noCache](CRUDRequest.md#nocache)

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

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[signal](CRUDRequest.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[timeout](CRUDRequest.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[token](CRUDRequest.md#token)

___

### userQuery

• `Optional` **userQuery**: `string`

A String representing the GUID value of the user query.
