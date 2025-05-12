[dynamics-web-api-wiki](../wiki/v1-v1-dynamics-web-api) / [DynamicsWebApi](../wiki/v1-Namespace.DynamicsWebApi) / RetrieveMultipleRequest

# Interface: RetrieveMultipleRequest

## Extends

- [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="apply"></a> `apply?` | `string` | Use the $apply to aggregate and group your data dynamically | - |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`async`](../wiki/v1-DynamicsWebApi.Interface.Request#async) |
| <a id="collection"></a> `collection?` | `string` | The name of the Entity Collection or Entity Logical name. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`collection`](../wiki/v1-DynamicsWebApi.Interface.Request#collection) |
| <a id="count"></a> `count?` | `boolean` | Boolean that sets the $count system query option with a value of true to include a count of entities that match the filter criteria up to 5000(per page).Do not use $top with $count! | - |
| <a id="expand"></a> `expand?` | [`Expand`](../wiki/v1-DynamicsWebApi.Interface.Expand)[] | An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned. | - |
| <a id="filter"></a> `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. | - |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`impersonate`](../wiki/v1-DynamicsWebApi.Interface.Request#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates the user.A String representing the GUID value for the Azure active directory object id. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`impersonateAAD`](../wiki/v1-DynamicsWebApi.Interface.Request#impersonateaad) |
| <a id="includeannotations"></a> `includeAnnotations?` | `string` | Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types. | - |
| <a id="maxpagesize"></a> `maxPageSize?` | `number` | Sets the odata.maxpagesize preference value to request the number of entities returned in the response. | - |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`noCache`](../wiki/v1-DynamicsWebApi.Interface.Request#nocache) |
| <a id="orderby"></a> `orderBy?` | `string`[] | An Array(of string) representing the order in which items are returned using the $orderby system query option.Use the asc or desc suffix to specify ascending or descending order respectively.The default is ascending if the suffix isn't applied. | - |
| <a id="partitionid"></a> `partitionId?` | `string` | v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage. | - |
| <a id="queryparams"></a> `queryParams?` | `string`[] | v.1.7.7+ Additional query parameters that either have not been implemented yet or they are parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | - |
| <a id="select"></a> `select?` | `string`[] | An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned. | - |
| <a id="skipnamecheck"></a> `skipNameCheck?` | `boolean` | Skips the collection name check in DynamicsWebApi. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`skipNameCheck`](../wiki/v1-DynamicsWebApi.Interface.Request#skipnamecheck) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`timeout`](../wiki/v1-DynamicsWebApi.Interface.Request#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`Request`](../wiki/v1-DynamicsWebApi.Interface.Request).[`token`](../wiki/v1-DynamicsWebApi.Interface.Request#token) |
| <a id="top"></a> `top?` | `number` | Limit the number of results returned by using the $top system query option.Do not use $top with $count! | - |
| <a id="trackchanges"></a> `trackChanges?` | `boolean` | Sets Prefer header with value 'odata.track-changes' to request that a delta link be returned which can subsequently be used to retrieve entity changes. | - |
