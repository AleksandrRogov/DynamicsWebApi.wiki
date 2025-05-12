[dynamics-web-api](../wiki/v2-dynamics-web-api) / CountAllRequest

# Interface: CountAllRequest

## Extends

- [`CountRequest`](../wiki/Interface.CountRequest)

## Properties

| Property | Type | Description | Overrides | Inherited from |
| ------ | ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | - | [`CountRequest`](../wiki/Interface.CountRequest).[`async`](../wiki/Interface.CountRequest#async) |
| <a id="collection"></a> `collection` | `string` | A name of the Entity Collection or Entity Logical name. | [`CountRequest`](../wiki/Interface.CountRequest).[`collection`](../wiki/Interface.CountRequest#collection) | - |
| <a id="filter"></a> `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. | - | [`CountRequest`](../wiki/Interface.CountRequest).[`filter`](../wiki/Interface.CountRequest#filter) |
| <a id="headers"></a> `headers?` | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. | - | [`CountRequest`](../wiki/Interface.CountRequest).[`headers`](../wiki/Interface.CountRequest#headers) |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. | - | [`CountRequest`](../wiki/Interface.CountRequest).[`impersonate`](../wiki/Interface.CountRequest#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. | - | [`CountRequest`](../wiki/Interface.CountRequest).[`impersonateAAD`](../wiki/Interface.CountRequest#impersonateaad) |
| <a id="inchangeset"></a> `inChangeSet?` | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. | - | [`CountRequest`](../wiki/Interface.CountRequest).[`inChangeSet`](../wiki/Interface.CountRequest#inchangeset) |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | - | [`CountRequest`](../wiki/Interface.CountRequest).[`noCache`](../wiki/Interface.CountRequest#nocache) |
| <a id="queryparams"></a> `queryParams?` | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | - | [`CountRequest`](../wiki/Interface.CountRequest).[`queryParams`](../wiki/Interface.CountRequest#queryparams) |
| <a id="select"></a> `select?` | `string`[] | An Array (of strings) representing the $select OData System Query Option to control which attributes will be returned. | - | - |
| <a id="signal"></a> `signal?` | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. | - | [`CountRequest`](../wiki/Interface.CountRequest).[`signal`](../wiki/Interface.CountRequest#signal) |
| <a id="tag"></a> `tag?` | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. | - | [`CountRequest`](../wiki/Interface.CountRequest).[`tag`](../wiki/Interface.CountRequest#tag) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | - | [`CountRequest`](../wiki/Interface.CountRequest).[`timeout`](../wiki/Interface.CountRequest#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | - | [`CountRequest`](../wiki/Interface.CountRequest).[`token`](../wiki/Interface.CountRequest#token) |
