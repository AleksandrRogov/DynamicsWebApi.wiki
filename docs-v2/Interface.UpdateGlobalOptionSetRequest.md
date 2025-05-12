[dynamics-web-api](../wiki/v2-dynamics-web-api) / UpdateGlobalOptionSetRequest

# Interface: UpdateGlobalOptionSetRequest

## Extends

- [`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`async`](../wiki/Interface.CreateRelationshipRequest#async)

***

### castType?

> `optional` **castType**: `string`

Use this parameter to cast the Global Option Set metadata to a specific type.

***

### data

> **data**: `any`

Relationship Definition.

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`data`](../wiki/Interface.CreateRelationshipRequest#data)

***

### headers?

> `optional` **headers**: [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`headers`](../wiki/Interface.CreateRelationshipRequest#headers)

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header.
A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`impersonate`](../wiki/Interface.CreateRelationshipRequest#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`impersonateAAD`](../wiki/Interface.CreateRelationshipRequest#impersonateaad)

***

### inChangeSet?

> `optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only.
By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`inChangeSet`](../wiki/Interface.CreateRelationshipRequest#inchangeset)

***

### mergeLabels?

> `optional` **mergeLabels**: `boolean`

Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false.

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`noCache`](../wiki/Interface.CreateRelationshipRequest#nocache)

***

### queryParams?

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`queryParams`](../wiki/Interface.CreateRelationshipRequest#queryparams)

***

### signal?

> `optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`signal`](../wiki/Interface.CreateRelationshipRequest#signal)

***

### tag?

> `optional` **tag**: `string`

Use this parameter to include a shared variable value that is accessible within a plug-in.

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`tag`](../wiki/Interface.CreateRelationshipRequest#tag)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`timeout`](../wiki/Interface.CreateRelationshipRequest#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest).[`token`](../wiki/Interface.CreateRelationshipRequest#token)
