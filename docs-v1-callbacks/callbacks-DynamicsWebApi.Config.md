# Interface: Config

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).Config

## Table of contents

### Properties

- [dataApi](../wiki/callbacks-DynamicsWebApi.Config#dataapi)
- [impersonate](../wiki/callbacks-DynamicsWebApi.Config#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.Config#impersonateaad)
- [includeAnnotations](../wiki/callbacks-DynamicsWebApi.Config#includeannotations)
- [maxPageSize](../wiki/callbacks-DynamicsWebApi.Config#maxpagesize)
- [onTokenRefresh](../wiki/callbacks-DynamicsWebApi.Config#ontokenrefresh)
- [proxy](../wiki/callbacks-DynamicsWebApi.Config#proxy)
- [returnRepresentation](../wiki/callbacks-DynamicsWebApi.Config#returnrepresentation)
- [serverUrl](../wiki/callbacks-DynamicsWebApi.Config#serverurl)
- [timeout](../wiki/callbacks-DynamicsWebApi.Config#timeout)
- [useEntityNames](../wiki/callbacks-DynamicsWebApi.Config#useentitynames)
- [webApiUrl](../wiki/callbacks-DynamicsWebApi.Config#webapiurl)
- [webApiVersion](../wiki/callbacks-DynamicsWebApi.Config#webapiversion)

## Properties

### dataApi

• `Optional` **dataApi**: [`ApiConfig`](../wiki/callbacks-DynamicsWebApi.ApiConfig)

Configuration object for Dataverse Web API. The name is based on the url path "data".

___

### impersonate

• `Optional` **impersonate**: `string`

A String representing a GUID value for the Dynamics 365 system user id

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

___

### includeAnnotations

• `Optional` **includeAnnotations**: `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

___

### maxPageSize

• `Optional` **maxPageSize**: `string`

Sets the odata.maxpagesize preference value to request the number of entities returned in the response.

___

### onTokenRefresh

• `Optional` **onTokenRefresh**: (`callback`: [`OnTokenAcquiredCallback`](../wiki/callbacks-DynamicsWebApi.OnTokenAcquiredCallback)) => `void`

#### Type declaration

▸ (`callback`): `void`

A function that is called when a security token needs to be refreshed.

##### Parameters

| Name | Type |
| :------ | :------ |
| `callback` | [`OnTokenAcquiredCallback`](../wiki/callbacks-DynamicsWebApi.OnTokenAcquiredCallback) |

##### Returns

`void`

___

### proxy

• `Optional` **proxy**: [`ProxyConfig`](../wiki/callbacks-DynamicsWebApi.ProxyConfig)

Proxy configuration

___

### returnRepresentation

• `Optional` **returnRepresentation**: `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

___

### serverUrl

• `Optional` **serverUrl**: `string`

The url to Dataverse API server, for example: https://contoso.api.crm.dynamics.com/. It is required when used in Node.js application.

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out

___

### useEntityNames

• `Optional` **useEntityNames**: `boolean`

Indicates whether to use Entity Logical Names instead of Collection Logical Names.

___

### webApiUrl

• `Optional` **webApiUrl**: `string`

**`Deprecated`**

use serverUrl together with dataApi (if required) instead

___

### webApiVersion

• `Optional` **webApiVersion**: `string`

**`Deprecated`**

use dataApi.version instead
