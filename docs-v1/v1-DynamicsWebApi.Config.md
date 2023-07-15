# Interface: Config

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).Config

## Table of contents

### Properties

- [dataApi](../wiki/v1-DynamicsWebApi.Config#dataapi)
- [impersonate](../wiki/v1-DynamicsWebApi.Config#impersonate)
- [impersonateAAD](../wiki/v1-DynamicsWebApi.Config#impersonateaad)
- [includeAnnotations](../wiki/v1-DynamicsWebApi.Config#includeannotations)
- [maxPageSize](../wiki/v1-DynamicsWebApi.Config#maxpagesize)
- [onTokenRefresh](../wiki/v1-DynamicsWebApi.Config#ontokenrefresh)
- [proxy](../wiki/v1-DynamicsWebApi.Config#proxy)
- [returnRepresentation](../wiki/v1-DynamicsWebApi.Config#returnrepresentation)
- [serverUrl](../wiki/v1-DynamicsWebApi.Config#serverurl)
- [timeout](../wiki/v1-DynamicsWebApi.Config#timeout)
- [useEntityNames](../wiki/v1-DynamicsWebApi.Config#useentitynames)
- [webApiUrl](../wiki/v1-DynamicsWebApi.Config#webapiurl)
- [webApiVersion](../wiki/v1-DynamicsWebApi.Config#webapiversion)

## Properties

### dataApi

• `Optional` **dataApi**: [`ApiConfig`](../wiki/v1-DynamicsWebApi.ApiConfig)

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

• `Optional` **onTokenRefresh**: (`callback`: [`OnTokenAcquiredCallback`](../wiki/v1-DynamicsWebApi.OnTokenAcquiredCallback)) => `void`

#### Type declaration

▸ (`callback`): `void`

A function that is called when a security token needs to be refreshed.

##### Parameters

| Name | Type |
| :------ | :------ |
| `callback` | [`OnTokenAcquiredCallback`](../wiki/v1-DynamicsWebApi.OnTokenAcquiredCallback) |

##### Returns

`void`

___

### proxy

• `Optional` **proxy**: [`ProxyConfig`](../wiki/v1-DynamicsWebApi.ProxyConfig)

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
