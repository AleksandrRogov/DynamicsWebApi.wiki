[dynamics-web-api](../v2-dynamics-web-api.md) / RetrieveMultipleRequest

# Interface: RetrieveMultipleRequest

## Hierarchy

- [`Request`](Request.md)

  ↳ **`RetrieveMultipleRequest`**

## Table of contents

### Properties

- [apply](RetrieveMultipleRequest.md#apply)
- [async](RetrieveMultipleRequest.md#async)
- [collection](RetrieveMultipleRequest.md#collection)
- [count](RetrieveMultipleRequest.md#count)
- [expand](RetrieveMultipleRequest.md#expand)
- [filter](RetrieveMultipleRequest.md#filter)
- [impersonate](RetrieveMultipleRequest.md#impersonate)
- [impersonateAAD](RetrieveMultipleRequest.md#impersonateaad)
- [inChangeSet](RetrieveMultipleRequest.md#inchangeset)
- [includeAnnotations](RetrieveMultipleRequest.md#includeannotations)
- [maxPageSize](RetrieveMultipleRequest.md#maxpagesize)
- [noCache](RetrieveMultipleRequest.md#nocache)
- [orderBy](RetrieveMultipleRequest.md#orderby)
- [partitionId](RetrieveMultipleRequest.md#partitionid)
- [queryParams](RetrieveMultipleRequest.md#queryparams)
- [select](RetrieveMultipleRequest.md#select)
- [signal](RetrieveMultipleRequest.md#signal)
- [timeout](RetrieveMultipleRequest.md#timeout)
- [token](RetrieveMultipleRequest.md#token)
- [top](RetrieveMultipleRequest.md#top)
- [trackChanges](RetrieveMultipleRequest.md#trackchanges)

## Properties

### apply

• `Optional` **apply**: `string`

Use the $apply to aggregate and group your data dynamically

___

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[Request](Request.md).[async](Request.md#async)

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Inherited from

[Request](Request.md).[collection](Request.md#collection)

___

### count

• `Optional` **count**: `boolean`

Boolean that sets the $count system query option with a value of true to include a count of entities that match the filter criteria up to 5000(per page).Do not use $top with $count!

___

### expand

• `Optional` **expand**: [`Expand`](Expand.md)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___

### filter

• `Optional` **filter**: `string`

Use the $filter system query option to set criteria for which entities will be returned.

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[Request](Request.md).[impersonate](Request.md#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[Request](Request.md).[impersonateAAD](Request.md#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[Request](Request.md).[inChangeSet](Request.md#inchangeset)

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

___

### maxPageSize

• `Optional` **maxPageSize**: `number`

Sets the odata.maxpagesize preference value to request the number of entities returned in the response.

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[Request](Request.md).[noCache](Request.md#nocache)

___

### orderBy

• `Optional` **orderBy**: `string`[]

An Array(of string) representing the order in which items are returned using the $orderby system query option.Use the asc or desc suffix to specify ascending or descending order respectively.The default is ascending if the suffix isn't applied.

___

### partitionId

• `Optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

___

### queryParams

• `Optional` **queryParams**: `string`[]

v.1.7.7+ Additional query parameters that either have not been implemented yet or they are parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

___

### select

• `Optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[Request](Request.md).[signal](Request.md#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[Request](Request.md).[timeout](Request.md#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[Request](Request.md).[token](Request.md#token)

___

### top

• `Optional` **top**: `number`

Limit the number of results returned by using the $top system query option.Do not use $top with $count!

___

### trackChanges

• `Optional` **trackChanges**: `boolean`

Sets Prefer header with value 'odata.track-changes' to request that a delta link be returned which can subsequently be used to retrieve entity changes.
