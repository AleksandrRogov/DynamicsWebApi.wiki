# Interface: RetrieveMultipleRequest

## Hierarchy

- [`Request`](../wiki/Request)

  ↳ **`RetrieveMultipleRequest`**

## Table of contents

### Properties

- [apply](../wiki/RetrieveMultipleRequest#apply)
- [async](../wiki/RetrieveMultipleRequest#async)
- [collection](../wiki/RetrieveMultipleRequest#collection)
- [count](../wiki/RetrieveMultipleRequest#count)
- [expand](../wiki/RetrieveMultipleRequest#expand)
- [filter](../wiki/RetrieveMultipleRequest#filter)
- [headers](../wiki/RetrieveMultipleRequest#headers)
- [impersonate](../wiki/RetrieveMultipleRequest#impersonate)
- [impersonateAAD](../wiki/RetrieveMultipleRequest#impersonateaad)
- [inChangeSet](../wiki/RetrieveMultipleRequest#inchangeset)
- [includeAnnotations](../wiki/RetrieveMultipleRequest#includeannotations)
- [maxPageSize](../wiki/RetrieveMultipleRequest#maxpagesize)
- [noCache](../wiki/RetrieveMultipleRequest#nocache)
- [orderBy](../wiki/RetrieveMultipleRequest#orderby)
- [partitionId](../wiki/RetrieveMultipleRequest#partitionid)
- [queryParams](../wiki/RetrieveMultipleRequest#queryparams)
- [select](../wiki/RetrieveMultipleRequest#select)
- [signal](../wiki/RetrieveMultipleRequest#signal)
- [timeout](../wiki/RetrieveMultipleRequest#timeout)
- [token](../wiki/RetrieveMultipleRequest#token)
- [top](../wiki/RetrieveMultipleRequest#top)
- [trackChanges](../wiki/RetrieveMultipleRequest#trackchanges)

## Properties

### apply

• `Optional` **apply**: `string`

Use the $apply to aggregate and group your data dynamically

___

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[Request](../wiki/Request).[async](../wiki/Request#async)

___

### collection

• **collection**: `string`

A name of the Entity Collection or Entity Logical name.

#### Overrides

[Request](../wiki/Request).[collection](../wiki/Request#collection)

___

### count

• `Optional` **count**: `boolean`

Boolean that sets the $count system query option with a value of true to include a count of entities that match the filter criteria up to 5000(per page).Do not use $top with $count!

___

### expand

• `Optional` **expand**: [`Expand`](../wiki/Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___

### filter

• `Optional` **filter**: `string`

Use the $filter system query option to set criteria for which entities will be returned.

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[Request](../wiki/Request).[headers](../wiki/Request#headers)

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[Request](../wiki/Request).[impersonate](../wiki/Request#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[Request](../wiki/Request).[impersonateAAD](../wiki/Request#impersonateaad)

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[Request](../wiki/Request).[inChangeSet](../wiki/Request#inchangeset)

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

[Request](../wiki/Request).[noCache](../wiki/Request#nocache)

___

### orderBy

• `Optional` **orderBy**: `string`[]

An Array(of string) representing the order in which items are returned using the $orderby system query option.Use the asc or desc suffix to specify ascending or descending order respectively.The default is ascending if the suffix isn't applied.

___

### partitionId

• `Optional` **partitionId**: `string`

A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

#### Inherited from

[Request](../wiki/Request).[queryParams](../wiki/Request#queryparams)

___

### select

• `Optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[Request](../wiki/Request).[signal](../wiki/Request#signal)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[Request](../wiki/Request).[timeout](../wiki/Request#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[Request](../wiki/Request).[token](../wiki/Request#token)

___

### top

• `Optional` **top**: `number`

Limit the number of results returned by using the $top system query option.Do not use $top with $count!

___

### trackChanges

• `Optional` **trackChanges**: `boolean`

Sets Prefer header with value 'odata.track-changes' to request that a delta link be returned which can subsequently be used to retrieve entity changes.
