[dynamics-web-api-wiki](../wiki/v1-v1-dynamics-web-api) / [DynamicsWebApi](../wiki/v1-Namespace.DynamicsWebApi) / RetrieveMultipleRequest

# Interface: RetrieveMultipleRequest

## Extends

- [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request)

## Properties

### apply?

> `optional` **apply**: `string`

Use the $apply to aggregate and group your data dynamically

***

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`async`](../wiki/v1-DynamicsWebApi.Interface.Request#async)

***

### collection?

> `optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`collection`](../wiki/v1-DynamicsWebApi.Interface.Request#collection)

***

### count?

> `optional` **count**: `boolean`

Boolean that sets the $count system query option with a value of true to include a count of entities that match the filter criteria up to 5000(per page).Do not use $top with $count!

***

### expand?

> `optional` **expand**: [`Expand`](../wiki/v1-DynamicsWebApi.Interface.Expand)[]

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

***

### filter?

> `optional` **filter**: `string`

Use the $filter system query option to set criteria for which entities will be returned.

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`impersonate`](../wiki/v1-DynamicsWebApi.Interface.Request#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`impersonateAAD`](../wiki/v1-DynamicsWebApi.Interface.Request#impersonateaad)

***

### includeAnnotations?

> `optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

***

### maxPageSize?

> `optional` **maxPageSize**: `number`

Sets the odata.maxpagesize preference value to request the number of entities returned in the response.

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`noCache`](../wiki/v1-DynamicsWebApi.Interface.Request#nocache)

***

### orderBy?

> `optional` **orderBy**: `string`[]

An Array(of string) representing the order in which items are returned using the $orderby system query option.Use the asc or desc suffix to specify ascending or descending order respectively.The default is ascending if the suffix isn't applied.

***

### partitionId?

> `optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

***

### queryParams?

> `optional` **queryParams**: `string`[]

v.1.7.7+ Additional query parameters that either have not been implemented yet or they are parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

***

### select?

> `optional` **select**: `string`[]

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

***

### skipNameCheck?

> `optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`skipNameCheck`](../wiki/v1-DynamicsWebApi.Interface.Request#skipnamecheck)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`timeout`](../wiki/v1-DynamicsWebApi.Interface.Request#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`token`](../wiki/v1-DynamicsWebApi.Interface.Request#token)

***

### top?

> `optional` **top**: `number`

Limit the number of results returned by using the $top system query option.Do not use $top with $count!

***

### trackChanges?

> `optional` **trackChanges**: `boolean`

Sets Prefer header with value 'odata.track-changes' to request that a delta link be returned which can subsequently be used to retrieve entity changes.
