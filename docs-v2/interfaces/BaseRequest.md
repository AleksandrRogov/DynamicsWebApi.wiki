[dynamics-web-api](../v2-dynamics-web-api.md) / BaseRequest

# Interface: BaseRequest

## Hierarchy

- **`BaseRequest`**

  ↳ [`BatchRequest`](BatchRequest.md)

  ↳ [`Request`](Request.md)

  ↳ [`UnboundFunctionRequest`](UnboundFunctionRequest.md)

  ↳ [`UnboundActionRequest`](UnboundActionRequest.md)

  ↳ [`CreateEntityRequest`](CreateEntityRequest.md)

  ↳ [`RetrieveEntityRequest`](RetrieveEntityRequest.md)

  ↳ [`RetrieveEntitiesRequest`](RetrieveEntitiesRequest.md)

  ↳ [`CreateAttributeRequest`](CreateAttributeRequest.md)

  ↳ [`RetrieveAttributesRequest`](RetrieveAttributesRequest.md)

  ↳ [`RetrieveAttributeRequest`](RetrieveAttributeRequest.md)

  ↳ [`CreateRelationshipRequest`](CreateRelationshipRequest.md)

  ↳ [`DeleteRelationshipRequest`](DeleteRelationshipRequest.md)

  ↳ [`RetrieveRelationshipsRequest`](RetrieveRelationshipsRequest.md)

  ↳ [`RetrieveRelationshipRequest`](RetrieveRelationshipRequest.md)

  ↳ [`CreateGlobalOptionSetRequest`](CreateGlobalOptionSetRequest.md)

  ↳ [`DeleteGlobalOptionSetRequest`](DeleteGlobalOptionSetRequest.md)

  ↳ [`RetrieveGlobalOptionSetsRequest`](RetrieveGlobalOptionSetsRequest.md)

  ↳ [`RetrieveGlobalOptionSetRequest`](RetrieveGlobalOptionSetRequest.md)

  ↳ [`CsdlMetadataRequest`](CsdlMetadataRequest.md)

  ↳ [`SearchRequest`](SearchRequest.md)

  ↳ [`SuggestRequest`](SuggestRequest.md)

  ↳ [`AutocompleteRequest`](AutocompleteRequest.md)

## Table of contents

### Properties

- [async](BaseRequest.md#async)
- [impersonate](BaseRequest.md#impersonate)
- [impersonateAAD](BaseRequest.md#impersonateaad)
- [inChangeSet](BaseRequest.md#inchangeset)
- [noCache](BaseRequest.md#nocache)
- [signal](BaseRequest.md#signal)
- [timeout](BaseRequest.md#timeout)
- [token](BaseRequest.md#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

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
