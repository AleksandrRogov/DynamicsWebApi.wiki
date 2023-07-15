[dynamics-web-api](../v2-dynamics-web-api.md) / FetchXmlRequest

# Interface: FetchXmlRequest

## Hierarchy

- [`FetchAllRequest`](FetchAllRequest.md)

  ↳ **`FetchXmlRequest`**

## Table of contents

### Properties

- [async](FetchXmlRequest.md#async)
- [collection](FetchXmlRequest.md#collection)
- [fetchXml](FetchXmlRequest.md#fetchxml)
- [impersonate](FetchXmlRequest.md#impersonate)
- [impersonateAAD](FetchXmlRequest.md#impersonateaad)
- [inChangeSet](FetchXmlRequest.md#inchangeset)
- [includeAnnotations](FetchXmlRequest.md#includeannotations)
- [noCache](FetchXmlRequest.md#nocache)
- [pageNumber](FetchXmlRequest.md#pagenumber)
- [pagingCookie](FetchXmlRequest.md#pagingcookie)
- [signal](FetchXmlRequest.md#signal)
- [timeout](FetchXmlRequest.md#timeout)
- [token](FetchXmlRequest.md#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[async](FetchAllRequest.md#async)

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[collection](FetchAllRequest.md#collection)

___

### fetchXml

• **fetchXml**: `string`

Sets FetchXML - a proprietary query language that provides capabilities to perform aggregation.

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[fetchXml](FetchAllRequest.md#fetchxml)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[impersonate](FetchAllRequest.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[impersonateAAD](FetchAllRequest.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[inChangeSet](FetchAllRequest.md#inchangeset)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation. Annotations provide additional information about lookups, options sets and other complex attribute types. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[includeAnnotations](FetchAllRequest.md#includeannotations)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[noCache](FetchAllRequest.md#nocache)

___

### pageNumber

• `Optional` **pageNumber**: `number`

Page number.

___

### pagingCookie

• `Optional` **pagingCookie**: `string`

Paging cookie. To retrive the first page, pagingCookie must be null.

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[signal](FetchAllRequest.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[timeout](FetchAllRequest.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[FetchAllRequest](FetchAllRequest.md).[token](FetchAllRequest.md#token)
