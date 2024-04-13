# Interface: RetrieveRequest

## Hierarchy

- [`CRUDRequest`](../wiki/CRUDRequest)

  ↳ **`RetrieveRequest`**

## Table of contents

### Properties

- [async](../wiki/RetrieveRequest#async)
- [collection](../wiki/RetrieveRequest#collection)
- [expand](../wiki/RetrieveRequest#expand)
- [headers](../wiki/RetrieveRequest#headers)
- [ifmatch](../wiki/RetrieveRequest#ifmatch)
- [ifnonematch](../wiki/RetrieveRequest#ifnonematch)
- [impersonate](../wiki/RetrieveRequest#impersonate)
- [impersonateAAD](../wiki/RetrieveRequest#impersonateaad)
- [inChangeSet](../wiki/RetrieveRequest#inchangeset)
- [includeAnnotations](../wiki/RetrieveRequest#includeannotations)
- [key](../wiki/RetrieveRequest#key)
- [metadataAttributeType](../wiki/RetrieveRequest#metadataattributetype)
- [navigationProperty](../wiki/RetrieveRequest#navigationproperty)
- [navigationPropertyKey](../wiki/RetrieveRequest#navigationpropertykey)
- [noCache](../wiki/RetrieveRequest#nocache)
- [partitionId](../wiki/RetrieveRequest#partitionid)
- [queryParams](../wiki/RetrieveRequest#queryparams)
- [savedQuery](../wiki/RetrieveRequest#savedquery)
- [select](../wiki/RetrieveRequest#select)
- [signal](../wiki/RetrieveRequest#signal)
- [timeout](../wiki/RetrieveRequest#timeout)
- [token](../wiki/RetrieveRequest#token)
- [userQuery](../wiki/RetrieveRequest#userquery)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](../wiki/CRUDRequest).[async](../wiki/CRUDRequest#async)

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Overrides

[CRUDRequest](../wiki/CRUDRequest).[collection](../wiki/CRUDRequest#collection)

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

### ifnonematch

• `Optional` **ifnonematch**: `string`

Sets If-None-Match header value that enables to use conditional retrieval in applicable requests.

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

___

### userQuery

• `Optional` **userQuery**: `string`

A String representing the GUID value of the user query.
