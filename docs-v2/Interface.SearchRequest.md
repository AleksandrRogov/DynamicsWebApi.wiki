[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchRequest

# Interface: ~~SearchRequest~~

## Deprecated

Use QueryRequest instead.

## Extends

- [`QueryRequest`](../wiki/Interface.QueryRequest)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> ~~`async?`~~ | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`QueryRequest`](../wiki/Interface.QueryRequest).[`async`](../wiki/Interface.QueryRequest#async) |
| <a id="headers"></a> ~~`headers?`~~ | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. | [`QueryRequest`](../wiki/Interface.QueryRequest).[`headers`](../wiki/Interface.QueryRequest#headers) |
| <a id="impersonate"></a> ~~`impersonate?`~~ | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. | [`QueryRequest`](../wiki/Interface.QueryRequest).[`impersonate`](../wiki/Interface.QueryRequest#impersonate) |
| <a id="impersonateaad"></a> ~~`impersonateAAD?`~~ | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. | [`QueryRequest`](../wiki/Interface.QueryRequest).[`impersonateAAD`](../wiki/Interface.QueryRequest#impersonateaad) |
| <a id="inchangeset"></a> ~~`inChangeSet?`~~ | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. | [`QueryRequest`](../wiki/Interface.QueryRequest).[`inChangeSet`](../wiki/Interface.QueryRequest#inchangeset) |
| <a id="nocache"></a> ~~`noCache?`~~ | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`QueryRequest`](../wiki/Interface.QueryRequest).[`noCache`](../wiki/Interface.QueryRequest#nocache) |
| <a id="query"></a> ~~`query`~~ | [`Query`](../wiki/Interface.Query) | Search query object | [`QueryRequest`](../wiki/Interface.QueryRequest).[`query`](../wiki/Interface.QueryRequest#query) |
| <a id="queryparams"></a> ~~`queryParams?`~~ | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | [`QueryRequest`](../wiki/Interface.QueryRequest).[`queryParams`](../wiki/Interface.QueryRequest#queryparams) |
| <a id="signal"></a> ~~`signal?`~~ | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. | [`QueryRequest`](../wiki/Interface.QueryRequest).[`signal`](../wiki/Interface.QueryRequest#signal) |
| <a id="tag"></a> ~~`tag?`~~ | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. | [`QueryRequest`](../wiki/Interface.QueryRequest).[`tag`](../wiki/Interface.QueryRequest#tag) |
| <a id="timeout"></a> ~~`timeout?`~~ | `number` | Sets a number of milliseconds before a request times out. | [`QueryRequest`](../wiki/Interface.QueryRequest).[`timeout`](../wiki/Interface.QueryRequest#timeout) |
| <a id="token"></a> ~~`token?`~~ | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`QueryRequest`](../wiki/Interface.QueryRequest).[`token`](../wiki/Interface.QueryRequest#token) |
