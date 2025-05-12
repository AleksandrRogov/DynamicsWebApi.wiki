[dynamics-web-api](../wiki/v2-dynamics-web-api) / BoundActionRequest

# Interface: BoundActionRequest\<TAction\>

## Extends

- [`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest)\<`TAction`\>.[`Request`](../wiki/Interface.Request)

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `TAction` | `any` |

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="action"></a> `action?` | `TAction` | An object that represents a Dynamics 365 action. | [`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest).[`action`](../wiki/Interface.UnboundActionRequest#action) |
| <a id="actionname"></a> `actionName` | `string` | A name of the Web API action. | [`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest).[`actionName`](../wiki/Interface.UnboundActionRequest#actionname) |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`Request`](../wiki/Interface.Request).[`async`](../wiki/Interface.Request#async) |
| <a id="backgroundoperationcallbackurl"></a> `backgroundOperationCallbackUrl?` | `string` | A callback URL when the background operation is completed. Dataverse uses this URL to send a POST request. | [`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest).[`backgroundOperationCallbackUrl`](../wiki/Interface.UnboundActionRequest#backgroundoperationcallbackurl) |
| <a id="collection"></a> `collection?` | `string` | A name of the Entity Collection or Entity Logical name. | [`Request`](../wiki/Interface.Request).[`collection`](../wiki/Interface.Request#collection) |
| <a id="headers"></a> `headers?` | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. | [`Request`](../wiki/Interface.Request).[`headers`](../wiki/Interface.Request#headers) |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. | [`Request`](../wiki/Interface.Request).[`impersonate`](../wiki/Interface.Request#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. | [`Request`](../wiki/Interface.Request).[`impersonateAAD`](../wiki/Interface.Request#impersonateaad) |
| <a id="inchangeset"></a> `inChangeSet?` | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. | [`Request`](../wiki/Interface.Request).[`inChangeSet`](../wiki/Interface.Request#inchangeset) |
| <a id="key"></a> `key?` | `string` | A String representing the GUID value for the record. | - |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`Request`](../wiki/Interface.Request).[`noCache`](../wiki/Interface.Request#nocache) |
| <a id="queryparams"></a> `queryParams?` | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | [`Request`](../wiki/Interface.Request).[`queryParams`](../wiki/Interface.Request#queryparams) |
| <a id="respondasync"></a> `respondAsync?` | `boolean` | Use background operations to send requests that Dataverse processes asynchronously. Background operations are useful when you don't want to maintain a connection while a request runs. | [`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest).[`respondAsync`](../wiki/Interface.UnboundActionRequest#respondasync) |
| <a id="signal"></a> `signal?` | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. | [`Request`](../wiki/Interface.Request).[`signal`](../wiki/Interface.Request#signal) |
| <a id="tag"></a> `tag?` | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. | [`Request`](../wiki/Interface.Request).[`tag`](../wiki/Interface.Request#tag) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`Request`](../wiki/Interface.Request).[`timeout`](../wiki/Interface.Request#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`Request`](../wiki/Interface.Request).[`token`](../wiki/Interface.Request#token) |
