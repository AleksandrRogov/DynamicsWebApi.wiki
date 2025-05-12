[dynamics-web-api](../wiki/v2-dynamics-web-api) / UpdateEntityRequest

# Interface: UpdateEntityRequest

## Extends

- [`CRUDRequest`](../wiki/Interface.CRUDRequest)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`async`](../wiki/Interface.CRUDRequest#async) |
| <a id="collection"></a> `collection?` | `string` | A name of the Entity Collection or Entity Logical name. | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`collection`](../wiki/Interface.CRUDRequest#collection) |
| <a id="data"></a> `data` | `any` | An object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties). | - |
| <a id="headers"></a> `headers?` | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`headers`](../wiki/Interface.CRUDRequest#headers) |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`impersonate`](../wiki/Interface.CRUDRequest#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`impersonateAAD`](../wiki/Interface.CRUDRequest#impersonateaad) |
| <a id="inchangeset"></a> `inChangeSet?` | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`inChangeSet`](../wiki/Interface.CRUDRequest#inchangeset) |
| <a id="key"></a> `key?` | `string` | A String representing collection record's Primary Key (GUID) or Alternate Key(s). | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`key`](../wiki/Interface.CRUDRequest#key) |
| <a id="mergelabels"></a> `mergeLabels?` | `boolean` | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. | - |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`noCache`](../wiki/Interface.CRUDRequest#nocache) |
| <a id="queryparams"></a> `queryParams?` | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`queryParams`](../wiki/Interface.CRUDRequest#queryparams) |
| <a id="signal"></a> `signal?` | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`signal`](../wiki/Interface.CRUDRequest#signal) |
| <a id="tag"></a> `tag?` | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`tag`](../wiki/Interface.CRUDRequest#tag) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`timeout`](../wiki/Interface.CRUDRequest#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`CRUDRequest`](../wiki/Interface.CRUDRequest).[`token`](../wiki/Interface.CRUDRequest#token) |
