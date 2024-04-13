# Interface: RetrieveMultipleRequest

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).RetrieveMultipleRequest

## Hierarchy

- [`Request`](../wiki/callbacks-DynamicsWebApi.Request)

  ↳ **`RetrieveMultipleRequest`**

## Table of contents

### Properties

- [apply](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#apply)
- [async](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#async)
- [collection](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#collection)
- [count](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#count)
- [expand](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#expand)
- [filter](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#filter)
- [impersonate](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#impersonateaad)
- [includeAnnotations](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#includeannotations)
- [maxPageSize](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#maxpagesize)
- [noCache](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#nocache)
- [orderBy](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#orderby)
- [partitionId](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#partitionid)
- [queryParams](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#queryparams)
- [select](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#select)
- [skipNameCheck](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#skipnamecheck)
- [timeout](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#token)
- [top](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest#top)

## Properties

### apply

• `Optional` **apply**: `string`

Use the $apply to aggregate and group your data dynamically

___

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[async](../wiki/callbacks-DynamicsWebApi.Request#async)

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[collection](../wiki/callbacks-DynamicsWebApi.Request#collection)

___

### count

• `Optional` **count**: `boolean`

Boolean that sets the $count system query option with a value of true to include a count of entities that match the filter criteria up to 5000(per page).Do not use $top with $count!

___

### expand

• `Optional` **expand**: [`Expand`](../wiki/callbacks-DynamicsWebApi.Expand)[]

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

[Request](../wiki/callbacks-DynamicsWebApi.Request).[impersonate](../wiki/callbacks-DynamicsWebApi.Request#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[impersonateAAD](../wiki/callbacks-DynamicsWebApi.Request#impersonateaad)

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

[Request](../wiki/callbacks-DynamicsWebApi.Request).[noCache](../wiki/callbacks-DynamicsWebApi.Request#nocache)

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

[Request](../wiki/callbacks-DynamicsWebApi.Request).[skipNameCheck](../wiki/callbacks-DynamicsWebApi.Request#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[timeout](../wiki/callbacks-DynamicsWebApi.Request#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[Request](../wiki/callbacks-DynamicsWebApi.Request).[token](../wiki/callbacks-DynamicsWebApi.Request#token)

___

### top

• `Optional` **top**: `number`

Limit the number of results returned by using the $top system query option.Do not use $top with $count!
