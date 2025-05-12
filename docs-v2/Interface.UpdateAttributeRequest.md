[dynamics-web-api](../wiki/v2-dynamics-web-api) / UpdateAttributeRequest

# Interface: UpdateAttributeRequest

## Extends

- [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`async`](../wiki/Interface.CreateAttributeRequest#async) |
| <a id="casttype"></a> `castType?` | `string` | Use this parameter to cast the Attribute to a specific type. | - |
| <a id="data"></a> `data` | `any` | Attribute metadata object. | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`data`](../wiki/Interface.CreateAttributeRequest#data) |
| <a id="entitykey"></a> `entityKey` | `string` | An Entity MetadataId or Alternate Key (such as LogicalName). | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`entityKey`](../wiki/Interface.CreateAttributeRequest#entitykey) |
| <a id="headers"></a> `headers?` | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`headers`](../wiki/Interface.CreateAttributeRequest#headers) |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`impersonate`](../wiki/Interface.CreateAttributeRequest#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`impersonateAAD`](../wiki/Interface.CreateAttributeRequest#impersonateaad) |
| <a id="inchangeset"></a> `inChangeSet?` | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`inChangeSet`](../wiki/Interface.CreateAttributeRequest#inchangeset) |
| <a id="mergelabels"></a> `mergeLabels?` | `boolean` | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. | - |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`noCache`](../wiki/Interface.CreateAttributeRequest#nocache) |
| <a id="queryparams"></a> `queryParams?` | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`queryParams`](../wiki/Interface.CreateAttributeRequest#queryparams) |
| <a id="signal"></a> `signal?` | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`signal`](../wiki/Interface.CreateAttributeRequest#signal) |
| <a id="tag"></a> `tag?` | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`tag`](../wiki/Interface.CreateAttributeRequest#tag) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`timeout`](../wiki/Interface.CreateAttributeRequest#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`token`](../wiki/Interface.CreateAttributeRequest#token) |
