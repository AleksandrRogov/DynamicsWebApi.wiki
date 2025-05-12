[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / Config

# Interface: Config

## Properties

### dataApi?

> `optional` **dataApi**: [`ApiConfig`](../wiki/callbacks-DynamicsWebApi.Interface.ApiConfig)

Configuration object for Dataverse Web API. The name is based on the url path "data".

***

### impersonate?

> `optional` **impersonate**: `string`

A String representing a GUID value for the Dynamics 365 system user id

***

### impersonateAAD?

> `optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

***

### includeAnnotations?

> `optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

***

### maxPageSize?

> `optional` **maxPageSize**: `string`

Sets the odata.maxpagesize preference value to request the number of entities returned in the response.

***

### onTokenRefresh()?

> `optional` **onTokenRefresh**: (`callback`) => `void`

A function that is called when a security token needs to be refreshed.

#### Parameters

##### callback

[`OnTokenAcquiredCallback`](../wiki/callbacks-DynamicsWebApi.Interface.OnTokenAcquiredCallback)

#### Returns

`void`

***

### proxy?

> `optional` **proxy**: [`ProxyConfig`](../wiki/callbacks-DynamicsWebApi.Interface.ProxyConfig)

Proxy configuration

***

### returnRepresentation?

> `optional` **returnRepresentation**: `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

***

### serverUrl?

> `optional` **serverUrl**: `string`

The url to Dataverse API server, for example: https://contoso.api.crm.dynamics.com/. It is required when used in Node.js application.

***

### timeout?

> `optional` **timeout**: `number`

Sets a number of milliseconds before a request times out

***

### useEntityNames?

> `optional` **useEntityNames**: `boolean`

Indicates whether to use Entity Logical Names instead of Collection Logical Names.

***

### ~~webApiUrl?~~

> `optional` **webApiUrl**: `string`

#### Deprecated

use serverUrl together with dataApi (if required) instead

***

### ~~webApiVersion?~~

> `optional` **webApiVersion**: `string`

#### Deprecated

use dataApi.version instead
