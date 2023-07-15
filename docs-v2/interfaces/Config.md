[dynamics-web-api](../v2-dynamics-web-api.md) / Config

# Interface: Config

## Table of contents

### Properties

- [dataApi](Config.md#dataapi)
- [impersonate](Config.md#impersonate)
- [impersonateAAD](Config.md#impersonateaad)
- [includeAnnotations](Config.md#includeannotations)
- [maxPageSize](Config.md#maxpagesize)
- [onTokenRefresh](Config.md#ontokenrefresh)
- [proxy](Config.md#proxy)
- [returnRepresentation](Config.md#returnrepresentation)
- [searchApi](Config.md#searchapi)
- [serverUrl](Config.md#serverurl)
- [timeout](Config.md#timeout)
- [useEntityNames](Config.md#useentitynames)

## Properties

### dataApi

• `Optional` **dataApi**: [`ApiConfig`](ApiConfig.md)

Configuration object for Dataverse Web API (with path "data").

___

### impersonate

• `Optional` **impersonate**: ``null`` \| `string`

Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid.

___

### impersonateAAD

• `Optional` **impersonateAAD**: ``null`` \| `string`

Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value.

___

### includeAnnotations

• `Optional` **includeAnnotations**: ``null`` \| `string`

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

___

### maxPageSize

• `Optional` **maxPageSize**: ``null`` \| `number`

Sets the odata.maxpagesize preference value to request the number of entities returned in the response.

___

### onTokenRefresh

• `Optional` **onTokenRefresh**: ``null`` \| () => `Promise`<`string` \| [`AccessToken`](AccessToken.md)\>

A function that is called when a security token needs to be refreshed.

___

### proxy

• `Optional` **proxy**: ``null`` \| [`ProxyConfig`](ProxyConfig.md)

Proxy configuration object.

___

### returnRepresentation

• `Optional` **returnRepresentation**: ``null`` \| `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

___

### searchApi

• `Optional` **searchApi**: [`ApiConfig`](ApiConfig.md)

Configuration object for Dataverse Search API (with path "search")

___

### serverUrl

• `Optional` **serverUrl**: ``null`` \| `string`

The url to Dataverse API server, for example: https://contoso.api.crm.dynamics.com/. It is required when used in Node.js application.

___

### timeout

• `Optional` **timeout**: ``null`` \| `number`

Sets a number of milliseconds before a request times out.

___

### useEntityNames

• `Optional` **useEntityNames**: ``null`` \| `boolean`

Indicates whether to use Entity Logical Names instead of Collection Logical Names.
