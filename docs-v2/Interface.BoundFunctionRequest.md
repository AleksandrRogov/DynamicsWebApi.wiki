[dynamics-web-api](../wiki/v2-dynamics-web-api) / BoundFunctionRequest

# Interface: BoundFunctionRequest

## Extends

- [`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`Request`](../wiki/Interface.Request)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`Request`](../wiki/Interface.Request).[`async`](../wiki/Interface.Request#async) |
| <a id="collection"></a> `collection?` | `string` | A name of the Entity Collection or Entity Logical name. | [`Request`](../wiki/Interface.Request).[`collection`](../wiki/Interface.Request#collection) |
| <a id="filter"></a> `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. | [`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`filter`](../wiki/Interface.UnboundFunctionRequest#filter) |
| <a id="functionname"></a> ~~`functionName?`~~ | `string` | Name of the function. **Deprecated** Use "name" parameter. | [`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`functionName`](../wiki/Interface.UnboundFunctionRequest#functionname) |
| <a id="headers"></a> `headers?` | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. | [`Request`](../wiki/Interface.Request).[`headers`](../wiki/Interface.Request#headers) |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. | [`Request`](../wiki/Interface.Request).[`impersonate`](../wiki/Interface.Request#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. | [`Request`](../wiki/Interface.Request).[`impersonateAAD`](../wiki/Interface.Request#impersonateaad) |
| <a id="inchangeset"></a> `inChangeSet?` | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. | [`Request`](../wiki/Interface.Request).[`inChangeSet`](../wiki/Interface.Request#inchangeset) |
| <a id="key"></a> `key?` | `string` | A String representing the GUID value for the record. | - |
| <a id="name"></a> `name?` | `string` | Name of the function. | [`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`name`](../wiki/Interface.UnboundFunctionRequest#name) |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`Request`](../wiki/Interface.Request).[`noCache`](../wiki/Interface.Request#nocache) |
| <a id="parameters"></a> `parameters?` | `any` | Function's input parameters. Example: { param1: "test", param2: 3 }. | [`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`parameters`](../wiki/Interface.UnboundFunctionRequest#parameters) |
| <a id="queryparams"></a> `queryParams?` | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | [`Request`](../wiki/Interface.Request).[`queryParams`](../wiki/Interface.Request#queryparams) |
| <a id="select"></a> `select?` | `string`[] | An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned. | [`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest).[`select`](../wiki/Interface.UnboundFunctionRequest#select) |
| <a id="signal"></a> `signal?` | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. | [`Request`](../wiki/Interface.Request).[`signal`](../wiki/Interface.Request#signal) |
| <a id="tag"></a> `tag?` | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. | [`Request`](../wiki/Interface.Request).[`tag`](../wiki/Interface.Request#tag) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`Request`](../wiki/Interface.Request).[`timeout`](../wiki/Interface.Request#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`Request`](../wiki/Interface.Request).[`token`](../wiki/Interface.Request#token) |
