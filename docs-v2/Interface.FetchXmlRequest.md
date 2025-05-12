[dynamics-web-api](../wiki/v2-dynamics-web-api) / FetchXmlRequest

# Interface: FetchXmlRequest

## Extends

- [`FetchAllRequest`](../wiki/Interface.FetchAllRequest)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`async`](../wiki/Interface.FetchAllRequest#async)

***

### collection?

> `optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`collection`](../wiki/Interface.FetchAllRequest#collection)

***

### fetchXml

> **fetchXml**: `string`

Sets FetchXML - a proprietary query language that provides capabilities to perform aggregation.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`fetchXml`](../wiki/Interface.FetchAllRequest#fetchxml)

***

### headers?

> `optional` **headers**: [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`headers`](../wiki/Interface.FetchAllRequest#headers)

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header.
A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`impersonate`](../wiki/Interface.FetchAllRequest#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`impersonateAAD`](../wiki/Interface.FetchAllRequest#impersonateaad)

***

### inChangeSet?

> `optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only.
By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`inChangeSet`](../wiki/Interface.FetchAllRequest#inchangeset)

***

### includeAnnotations?

> `optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation. Annotations provide additional information about lookups, options sets and other complex attribute types. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`includeAnnotations`](../wiki/Interface.FetchAllRequest#includeannotations)

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`noCache`](../wiki/Interface.FetchAllRequest#nocache)

***

### pageNumber?

> `optional` **pageNumber**: `number`

Page number.

***

### pagingCookie?

> `optional` **pagingCookie**: `string`

Paging cookie. To retrive the first page, pagingCookie must be null.

***

### queryParams?

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`queryParams`](../wiki/Interface.FetchAllRequest#queryparams)

***

### signal?

> `optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`signal`](../wiki/Interface.FetchAllRequest#signal)

***

### tag?

> `optional` **tag**: `string`

Use this parameter to include a shared variable value that is accessible within a plug-in.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`tag`](../wiki/Interface.FetchAllRequest#tag)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`timeout`](../wiki/Interface.FetchAllRequest#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`token`](../wiki/Interface.FetchAllRequest#token)
