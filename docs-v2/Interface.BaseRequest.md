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

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

***

### headers?

> `optional` **headers**: [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header.
A String representing the GUID value for the Dynamics 365 systemuserid.

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

***

### inChangeSet?

> `optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only.
By default, it's "true", except for GET operations - they are not allowed in Change Sets.

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

***

### queryParams?

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

***

### signal?

> `optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

***

### tag?

> `optional` **tag**: `string`

Use this parameter to include a shared variable value that is accessible within a plug-in.

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.
