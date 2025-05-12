[dynamics-web-api](../wiki/v2-dynamics-web-api) / UnboundFunctionRequest

# Interface: UnboundFunctionRequest

## Extends

- [`BaseRequest`](../wiki/Interface.BaseRequest)

## Extended by

- [`BoundFunctionRequest`](../wiki/Interface.BoundFunctionRequest)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`BaseRequest`](../wiki/Interface.BaseRequest).[`async`](../wiki/Interface.BaseRequest#async) |
| <a id="filter"></a> `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. | - |
| <a id="functionname"></a> ~~`functionName?`~~ | `string` | Name of the function. **Deprecated** Use "name" parameter. | - |
| <a id="headers"></a> `headers?` | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. | [`BaseRequest`](../wiki/Interface.BaseRequest).[`headers`](../wiki/Interface.BaseRequest#headers) |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. | [`BaseRequest`](../wiki/Interface.BaseRequest).[`impersonate`](../wiki/Interface.BaseRequest#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. | [`BaseRequest`](../wiki/Interface.BaseRequest).[`impersonateAAD`](../wiki/Interface.BaseRequest#impersonateaad) |
| <a id="inchangeset"></a> `inChangeSet?` | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. | [`BaseRequest`](../wiki/Interface.BaseRequest).[`inChangeSet`](../wiki/Interface.BaseRequest#inchangeset) |
| <a id="name"></a> `name?` | `string` | Name of the function. | - |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`BaseRequest`](../wiki/Interface.BaseRequest).[`noCache`](../wiki/Interface.BaseRequest#nocache) |
| <a id="parameters"></a> `parameters?` | `any` | Function's input parameters. Example: { param1: "test", param2: 3 }. | - |
| <a id="queryparams"></a> `queryParams?` | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | [`BaseRequest`](../wiki/Interface.BaseRequest).[`queryParams`](../wiki/Interface.BaseRequest#queryparams) |
| <a id="select"></a> `select?` | `string`[] | An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned. | - |
| <a id="signal"></a> `signal?` | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. | [`BaseRequest`](../wiki/Interface.BaseRequest).[`signal`](../wiki/Interface.BaseRequest#signal) |
| <a id="tag"></a> `tag?` | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. | [`BaseRequest`](../wiki/Interface.BaseRequest).[`tag`](../wiki/Interface.BaseRequest#tag) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`BaseRequest`](../wiki/Interface.BaseRequest).[`timeout`](../wiki/Interface.BaseRequest#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`BaseRequest`](../wiki/Interface.BaseRequest).[`token`](../wiki/Interface.BaseRequest#token) |
