[dynamics-web-api](../wiki/v2-dynamics-web-api) / UpdateAttributeRequest

# Interface: UpdateAttributeRequest

## Extends

- [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest)

## Properties

### async?

> `optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`async`](../wiki/Interface.CreateAttributeRequest#async)

***

### castType?

> `optional` **castType**: `string`

Use this parameter to cast the Attribute to a specific type.

***

### data

> **data**: `any`

Attribute metadata object.

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`data`](../wiki/Interface.CreateAttributeRequest#data)

***

### entityKey

> **entityKey**: `string`

An Entity MetadataId or Alternate Key (such as LogicalName).

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`entityKey`](../wiki/Interface.CreateAttributeRequest#entitykey)

***

### headers?

> `optional` **headers**: [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection)

Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set.

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`headers`](../wiki/Interface.CreateAttributeRequest#headers)

***

### impersonate?

> `optional` **impersonate**: `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header.
A String representing the GUID value for the Dynamics 365 systemuserid.

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`impersonate`](../wiki/Interface.CreateAttributeRequest#impersonate)

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`impersonateAAD`](../wiki/Interface.CreateAttributeRequest#impersonateaad)

***

### inChangeSet?

> `optional` **inChangeSet**: `boolean`

Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only.
By default, it's "true", except for GET operations - they are not allowed in Change Sets.

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`inChangeSet`](../wiki/Interface.CreateAttributeRequest#inchangeset)

***

### mergeLabels?

> `optional` **mergeLabels**: `boolean`

Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false.

***

### noCache?

> `optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`noCache`](../wiki/Interface.CreateAttributeRequest#nocache)

***

### queryParams?

> `optional` **queryParams**: `string`[]

Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy".
Important! These parameters ARE NOT URI encoded!

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`queryParams`](../wiki/Interface.CreateAttributeRequest#queryparams)

***

### signal?

> `optional` **signal**: `AbortSignal`

The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object.

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`signal`](../wiki/Interface.CreateAttributeRequest#signal)

***

### tag?

> `optional` **tag**: `string`

Use this parameter to include a shared variable value that is accessible within a plug-in.

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`tag`](../wiki/Interface.CreateAttributeRequest#tag)

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`timeout`](../wiki/Interface.CreateAttributeRequest#timeout)

***

### token?

> `optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest).[`token`](../wiki/Interface.CreateAttributeRequest#token)
