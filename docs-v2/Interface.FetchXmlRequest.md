[dynamics-web-api](../wiki/v2-dynamics-web-api) / FetchXmlRequest

# Interface: FetchXmlRequest

## Extends

- [`FetchAllRequest`](../wiki/Interface.FetchAllRequest)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`async`](../wiki/Interface.FetchAllRequest#async) |
| <a id="collection"></a> `collection?` | `string` | A name of the Entity Collection or Entity Logical name. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`collection`](../wiki/Interface.FetchAllRequest#collection) |
| <a id="fetchxml"></a> `fetchXml` | `string` | Sets FetchXML - a proprietary query language that provides capabilities to perform aggregation. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`fetchXml`](../wiki/Interface.FetchAllRequest#fetchxml) |
| <a id="headers"></a> `headers?` | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`headers`](../wiki/Interface.FetchAllRequest#headers) |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`impersonate`](../wiki/Interface.FetchAllRequest#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`impersonateAAD`](../wiki/Interface.FetchAllRequest#impersonateaad) |
| <a id="inchangeset"></a> `inChangeSet?` | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`inChangeSet`](../wiki/Interface.FetchAllRequest#inchangeset) |
| <a id="includeannotations"></a> `includeAnnotations?` | `string` | Sets Prefer header with value "odata.include-annotations=" and the specified annotation. Annotations provide additional information about lookups, options sets and other complex attribute types. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`includeAnnotations`](../wiki/Interface.FetchAllRequest#includeannotations) |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`noCache`](../wiki/Interface.FetchAllRequest#nocache) |
| <a id="pagenumber"></a> `pageNumber?` | `number` | Page number. | - |
| <a id="pagingcookie"></a> `pagingCookie?` | `string` | Paging cookie. To retrive the first page, pagingCookie must be null. | - |
| <a id="queryparams"></a> `queryParams?` | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`queryParams`](../wiki/Interface.FetchAllRequest#queryparams) |
| <a id="signal"></a> `signal?` | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`signal`](../wiki/Interface.FetchAllRequest#signal) |
| <a id="tag"></a> `tag?` | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`tag`](../wiki/Interface.FetchAllRequest#tag) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`timeout`](../wiki/Interface.FetchAllRequest#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest).[`token`](../wiki/Interface.FetchAllRequest#token) |
