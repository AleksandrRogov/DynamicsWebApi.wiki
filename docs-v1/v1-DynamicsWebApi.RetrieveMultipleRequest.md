# Interface: RetrieveMultipleRequest

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).RetrieveMultipleRequest

## Hierarchy

- [`Request`](../wiki/v1-DynamicsWebApi.Request)

  ↳ **`RetrieveMultipleRequest`**

## Table of contents

### Properties

- [apply](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#apply)
- [async](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#async)
- [collection](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#collection)
- [count](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#count)
- [expand](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#expand)
- [filter](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#filter)
- [impersonate](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#impersonate)
- [impersonateAAD](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#impersonateaad)
- [includeAnnotations](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#includeannotations)
- [maxPageSize](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#maxpagesize)
- [noCache](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#nocache)
- [orderBy](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#orderby)
- [partitionId](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#partitionid)
- [queryParams](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#queryparams)
- [select](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#select)
- [skipNameCheck](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#skipnamecheck)
- [timeout](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#timeout)
- [token](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#token)
- [top](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#top)
- [trackChanges](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest#trackchanges)

## Properties

### apply

• `Optional` **apply**: `string`

Use the $apply to aggregate and group your data dynamically

___

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[async](../wiki/v1-DynamicsWebApi.Request#async)

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[collection](../wiki/v1-DynamicsWebApi.Request#collection)

___

### count

• `Optional` **count**: `boolean`

Boolean that sets the $count system query option with a value of true to include a count of entities that match the filter criteria up to 5000(per page).Do not use $top with $count!

___

### expand

• `Optional` **expand**: [`Expand`](../wiki/v1-DynamicsWebApi.Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___

### filter

• `Optional` **filter**: `string`

Use the $filter system query option to set criteria for which entities will be returned.

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[impersonate](../wiki/v1-DynamicsWebApi.Request#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[impersonateAAD](../wiki/v1-DynamicsWebApi.Request#impersonateaad)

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

[Request](../wiki/v1-DynamicsWebApi.Request).[noCache](../wiki/v1-DynamicsWebApi.Request#nocache)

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

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[skipNameCheck](../wiki/v1-DynamicsWebApi.Request#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[timeout](../wiki/v1-DynamicsWebApi.Request#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[Request](../wiki/v1-DynamicsWebApi.Request).[token](../wiki/v1-DynamicsWebApi.Request#token)

___

### top

• `Optional` **top**: `number`

Limit the number of results returned by using the $top system query option.Do not use $top with $count!

___

### trackChanges

• `Optional` **trackChanges**: `boolean`

Sets Prefer header with value 'odata.track-changes' to request that a delta link be returned which can subsequently be used to retrieve entity changes.
