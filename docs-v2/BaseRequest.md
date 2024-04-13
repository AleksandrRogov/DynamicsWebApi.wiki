# Interface: BaseRequest

## Hierarchy

- **`BaseRequest`**

  ↳ [`BatchRequest`](../wiki/BatchRequest)

  ↳ [`Request`](../wiki/Request)

  ↳ [`UnboundFunctionRequest`](../wiki/UnboundFunctionRequest)

  ↳ [`UnboundActionRequest`](../wiki/UnboundActionRequest)

  ↳ [`CreateEntityRequest`](../wiki/CreateEntityRequest)

  ↳ [`RetrieveEntityRequest`](../wiki/RetrieveEntityRequest)

  ↳ [`RetrieveEntitiesRequest`](../wiki/RetrieveEntitiesRequest)

  ↳ [`CreateAttributeRequest`](../wiki/CreateAttributeRequest)

  ↳ [`RetrieveAttributesRequest`](../wiki/RetrieveAttributesRequest)

  ↳ [`RetrieveAttributeRequest`](../wiki/RetrieveAttributeRequest)

  ↳ [`CreateRelationshipRequest`](../wiki/CreateRelationshipRequest)

  ↳ [`DeleteRelationshipRequest`](../wiki/DeleteRelationshipRequest)

  ↳ [`RetrieveRelationshipsRequest`](../wiki/RetrieveRelationshipsRequest)

  ↳ [`RetrieveRelationshipRequest`](../wiki/RetrieveRelationshipRequest)

  ↳ [`CreateGlobalOptionSetRequest`](../wiki/CreateGlobalOptionSetRequest)

  ↳ [`DeleteGlobalOptionSetRequest`](../wiki/DeleteGlobalOptionSetRequest)

  ↳ [`RetrieveGlobalOptionSetsRequest`](../wiki/RetrieveGlobalOptionSetsRequest)

  ↳ [`RetrieveGlobalOptionSetRequest`](../wiki/RetrieveGlobalOptionSetRequest)

  ↳ [`CsdlMetadataRequest`](../wiki/CsdlMetadataRequest)

  ↳ [`SearchRequest`](../wiki/SearchRequest)

  ↳ [`SuggestRequest`](../wiki/SuggestRequest)

  ↳ [`AutocompleteRequest`](../wiki/AutocompleteRequest)

## Table of contents

### Properties

- [async](../wiki/BaseRequest#async)
- [headers](../wiki/BaseRequest#headers)
- [impersonate](../wiki/BaseRequest#impersonate)
- [impersonateAAD](../wiki/BaseRequest#impersonateaad)
- [inChangeSet](../wiki/BaseRequest#inchangeset)
- [noCache](../wiki/BaseRequest#nocache)
- [queryParams](../wiki/BaseRequest#queryparams)
- [signal](../wiki/BaseRequest#signal)
- [timeout](../wiki/BaseRequest#timeout)
- [token](../wiki/BaseRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

___

### inChangeSet

• `Optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets.

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

___

### queryParams

• `Optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded!

___

### signal

• `Optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.
