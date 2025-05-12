[dynamics-web-api](../wiki/v2-dynamics-web-api) / BaseRequest

# Interface: BaseRequest

## Extended by

- [`BatchRequest`](../wiki/Interface.BatchRequest)
- [`Request`](../wiki/Interface.Request)
- [`UnboundFunctionRequest`](../wiki/Interface.UnboundFunctionRequest)
- [`UnboundActionRequest`](../wiki/Interface.UnboundActionRequest)
- [`CreateEntityRequest`](../wiki/Interface.CreateEntityRequest)
- [`RetrieveEntityRequest`](../wiki/Interface.RetrieveEntityRequest)
- [`RetrieveEntitiesRequest`](../wiki/Interface.RetrieveEntitiesRequest)
- [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest)
- [`RetrieveAttributesRequest`](../wiki/Interface.RetrieveAttributesRequest)
- [`RetrieveAttributeRequest`](../wiki/Interface.RetrieveAttributeRequest)
- [`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest)
- [`DeleteRelationshipRequest`](../wiki/Interface.DeleteRelationshipRequest)
- [`RetrieveRelationshipsRequest`](../wiki/Interface.RetrieveRelationshipsRequest)
- [`RetrieveRelationshipRequest`](../wiki/Interface.RetrieveRelationshipRequest)
- [`CreateGlobalOptionSetRequest`](../wiki/Interface.CreateGlobalOptionSetRequest)
- [`DeleteGlobalOptionSetRequest`](../wiki/Interface.DeleteGlobalOptionSetRequest)
- [`RetrieveGlobalOptionSetsRequest`](../wiki/Interface.RetrieveGlobalOptionSetsRequest)
- [`RetrieveGlobalOptionSetRequest`](../wiki/Interface.RetrieveGlobalOptionSetRequest)
- [`CsdlMetadataRequest`](../wiki/Interface.CsdlMetadataRequest)
- [`QueryRequest`](../wiki/Interface.QueryRequest)
- [`SuggestRequest`](../wiki/Interface.SuggestRequest)
- [`AutocompleteRequest`](../wiki/Interface.AutocompleteRequest)

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). |
| <a id="headers"></a> `headers?` | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. |
| <a id="inchangeset"></a> `inChangeSet?` | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. |
| <a id="queryparams"></a> `queryParams?` | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! |
| <a id="signal"></a> `signal?` | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. |
| <a id="tag"></a> `tag?` | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. |
