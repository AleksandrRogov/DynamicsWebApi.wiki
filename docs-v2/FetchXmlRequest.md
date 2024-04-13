# Interface: FetchXmlRequest

## Hierarchy

- [`FetchAllRequest`](../wiki/FetchAllRequest)

  ↳ **`FetchXmlRequest`**

## Table of contents

### Properties

- [async](../wiki/FetchXmlRequest#async)
- [collection](../wiki/FetchXmlRequest#collection)
- [fetchXml](../wiki/FetchXmlRequest#fetchxml)
- [headers](../wiki/FetchXmlRequest#headers)
- [impersonate](../wiki/FetchXmlRequest#impersonate)
- [impersonateAAD](../wiki/FetchXmlRequest#impersonateaad)
- [inChangeSet](../wiki/FetchXmlRequest#inchangeset)
- [includeAnnotations](../wiki/FetchXmlRequest#includeannotations)
- [noCache](../wiki/FetchXmlRequest#nocache)
- [pageNumber](../wiki/FetchXmlRequest#pagenumber)
- [pagingCookie](../wiki/FetchXmlRequest#pagingcookie)
- [queryParams](../wiki/FetchXmlRequest#queryparams)
- [signal](../wiki/FetchXmlRequest#signal)
- [timeout](../wiki/FetchXmlRequest#timeout)
- [token](../wiki/FetchXmlRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[async](../wiki/FetchAllRequest#async)

___

### collection

• `Optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[collection](../wiki/FetchAllRequest#collection)

___

### fetchXml

• **fetchXml**: `string`

Sets FetchXML - a proprietary query language that provides capabilities to perform aggregation.

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[fetchXml](../wiki/FetchAllRequest#fetchxml)

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[headers](../wiki/FetchAllRequest#headers)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[impersonate](../wiki/FetchAllRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[impersonateAAD](../wiki/FetchAllRequest#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[inChangeSet](../wiki/FetchAllRequest#inchangeset)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation. Annotations provide additional information about lookups, options sets and other complex attribute types. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[includeAnnotations](../wiki/FetchAllRequest#includeannotations)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[noCache](../wiki/FetchAllRequest#nocache)

___

### pageNumber

• `Optional` **pageNumber**: `number`

Page number.

___

### pagingCookie

• `Optional` **pagingCookie**: `string`

Paging cookie. To retrive the first page, pagingCookie must be null.

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[queryParams](../wiki/FetchAllRequest#queryparams)

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[signal](../wiki/FetchAllRequest#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[timeout](../wiki/FetchAllRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[FetchAllRequest](../wiki/FetchAllRequest).[token](../wiki/FetchAllRequest#token)
