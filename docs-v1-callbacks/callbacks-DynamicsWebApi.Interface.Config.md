[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / Config

# Interface: Config

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="dataapi"></a> `dataApi?` | [`ApiConfig`](../wiki/callbacks-DynamicsWebApi.Interface.ApiConfig) | Configuration object for Dataverse Web API. The name is based on the url path "data". |
| <a id="impersonate"></a> `impersonate?` | `string` | A String representing a GUID value for the Dynamics 365 system user id |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates the user.A String representing the GUID value for the Azure active directory object id. |
| <a id="includeannotations"></a> `includeAnnotations?` | `string` | Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types. |
| <a id="maxpagesize"></a> `maxPageSize?` | `string` | Sets the odata.maxpagesize preference value to request the number of entities returned in the response. |
| <a id="ontokenrefresh"></a> `onTokenRefresh?` | (`callback`) => `void` | A function that is called when a security token needs to be refreshed. |
| <a id="proxy"></a> `proxy?` | [`ProxyConfig`](../wiki/callbacks-DynamicsWebApi.Interface.ProxyConfig) | Proxy configuration |
| <a id="returnrepresentation"></a> `returnRepresentation?` | `boolean` | Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request. |
| <a id="serverurl"></a> `serverUrl?` | `string` | The url to Dataverse API server, for example: https://contoso.api.crm.dynamics.com/. It is required when used in Node.js application. |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out |
| <a id="useentitynames"></a> `useEntityNames?` | `boolean` | Indicates whether to use Entity Logical Names instead of Collection Logical Names. |
| <a id="webapiurl"></a> ~~`webApiUrl?`~~ | `string` | **Deprecated** use serverUrl together with dataApi (if required) instead |
| <a id="webapiversion"></a> ~~`webApiVersion?`~~ | `string` | **Deprecated** use dataApi.version instead |
