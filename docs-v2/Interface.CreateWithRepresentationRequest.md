[dynamics-web-api](../wiki/v2-dynamics-web-api) / CreateWithRepresentationRequest

# Interface: CreateWithRepresentationRequest\<TData\>

## Extends

- `Omit`\<[`CreateRequest`](../wiki/Interface.CreateRequest)\<`TData`\>, `"returnRepresentation"`\>

## Type Parameters

### TData

`TData` = `any`

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

`Omit.async`

***

### bypassCustomPluginExecution?

> `optional` **bypassCustomPluginExecution**: `boolean`

If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

#### Inherited from

`Omit.bypassCustomPluginExecution`

***

### collection?

> `optional` **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

`Omit.collection`

***

### contentId?

> `optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

#### Inherited from

`Omit.contentId`

***

### data?

> `optional` **data**: `TData`

A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties).

#### Inherited from

`Omit.data`

***

### duplicateDetection?

> `optional` **duplicateDetection**: `boolean`

Web API v9+ only! Boolean that enables duplicate detection.

#### Inherited from

`Omit.duplicateDetection`

***

### expand?

> `optional` **expand**: `string` \| [`Expand`](../wiki/Interface.Expand)[]

An array of Expand Objects representing the $expand OData System Query Option value to control which related records are also returned. Can also accept a string.

#### Inherited from

`Omit.expand`

***

### headers?

> `optional` **headers**: [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

`Omit.headers`

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header.
A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

`Omit.impersonate`

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

`Omit.impersonateAAD`

***

### inChangeSet?

> `optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only.
By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

`Omit.inChangeSet`

***

### includeAnnotations?

> `optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

#### Inherited from

`Omit.includeAnnotations`

***

### key?

> `optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

`Omit.key`

***

### navigationProperty?

> `optional` **navigationProperty**: `string`

A String representing the name of a single - valued navigation property. Useful when needed to retrieve information about a related record in a single request.

#### Inherited from

`Omit.navigationProperty`

***

### navigationPropertyKey?

> `optional` **navigationPropertyKey**: `string`

A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

#### Inherited from

`Omit.navigationPropertyKey`

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

`Omit.noCache`

***

### partitionId?

> `optional` **partitionId**: `string`

A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

#### Inherited from

`Omit.partitionId`

***

### queryParams?

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

#### Inherited from

`Omit.queryParams`

***

### returnRepresentation

> **returnRepresentation**: `true`

***

### select?

> `optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

#### Inherited from

`Omit.select`

***

### signal?

> `optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

`Omit.signal`

***

### tag?

> `optional` **tag**: `string`

Use this parameter to include a shared variable value that is accessible within a plug-in.

#### Inherited from

`Omit.tag`

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

`Omit.timeout`

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

`Omit.token`
