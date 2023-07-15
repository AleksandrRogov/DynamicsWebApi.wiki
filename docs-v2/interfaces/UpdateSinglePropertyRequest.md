[dynamics-web-api](../v2-dynamics-web-api.md) / UpdateSinglePropertyRequest

# Interface: UpdateSinglePropertyRequest

## Hierarchy

- [`CRUDRequest`](CRUDRequest.md)

  ↳ **`UpdateSinglePropertyRequest`**

## Table of contents

### Properties

- [async](UpdateSinglePropertyRequest.md#async)
- [collection](UpdateSinglePropertyRequest.md#collection)
- [contentId](UpdateSinglePropertyRequest.md#contentid)
- [expand](UpdateSinglePropertyRequest.md#expand)
- [fieldValuePair](UpdateSinglePropertyRequest.md#fieldvaluepair)
- [ifmatch](UpdateSinglePropertyRequest.md#ifmatch)
- [impersonate](UpdateSinglePropertyRequest.md#impersonate)
- [impersonateAAD](UpdateSinglePropertyRequest.md#impersonateaad)
- [inChangeSet](UpdateSinglePropertyRequest.md#inchangeset)
- [includeAnnotations](UpdateSinglePropertyRequest.md#includeannotations)
- [key](UpdateSinglePropertyRequest.md#key)
- [noCache](UpdateSinglePropertyRequest.md#nocache)
- [returnRepresentation](UpdateSinglePropertyRequest.md#returnrepresentation)
- [select](UpdateSinglePropertyRequest.md#select)
- [signal](UpdateSinglePropertyRequest.md#signal)
- [timeout](UpdateSinglePropertyRequest.md#timeout)
- [token](UpdateSinglePropertyRequest.md#token)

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

### contentId

• `Optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

___

### expand

• `Optional` **expand**: [`Expand`](Expand.md)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___

### fieldValuePair

• **fieldValuePair**: `Object`

Object with a logical name of the field as a key and a value to update with. Example: {subject: "Update Record"}

#### Index signature

▪ [key: `string`]: `any`

___

### ifmatch

• `Optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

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

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CRUDRequest](CRUDRequest.md).[noCache](CRUDRequest.md#nocache)

___

### returnRepresentation

• `Optional` **returnRepresentation**: `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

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
