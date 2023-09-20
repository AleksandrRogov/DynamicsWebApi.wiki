# Interface: Config

## Table of contents

### Properties

- [dataApi](../wiki/Config#dataapi)
- [headers](../wiki/Config#headers)
- [impersonate](../wiki/Config#impersonate)
- [impersonateAAD](../wiki/Config#impersonateaad)
- [includeAnnotations](../wiki/Config#includeannotations)
- [maxPageSize](../wiki/Config#maxpagesize)
- [onTokenRefresh](../wiki/Config#ontokenrefresh)
- [proxy](../wiki/Config#proxy)
- [returnRepresentation](../wiki/Config#returnrepresentation)
- [searchApi](../wiki/Config#searchapi)
- [serverUrl](../wiki/Config#serverurl)
- [timeout](../wiki/Config#timeout)
- [useEntityNames](../wiki/Config#useentitynames)

## Properties

### dataApi

• `Optional` **dataApi**: [`ApiConfig`](../wiki/ApiConfig)

Configuration object for Dataverse Web API (with path "data").

___

### headers

• `Optional` **headers**: [`HeaderCollection`](../wiki/v2-Home#headercollection)

Default headers to supply with each request.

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

• `Optional` **onTokenRefresh**: ``null`` \| () => `Promise`<``null`` \| `string` \| [`AccessToken`](../wiki/AccessToken)\>

A function that is called when a security token needs to be refreshed.

___

### proxy

• `Optional` **proxy**: ``null`` \| [`ProxyConfig`](../wiki/ProxyConfig)

Proxy configuration object.

___

### returnRepresentation

• `Optional` **returnRepresentation**: ``null`` \| `boolean`

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

___

### searchApi

• `Optional` **searchApi**: [`ApiConfig`](../wiki/ApiConfig)

Configuration object for Dataverse Search API (with path "search").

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
