[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / DeleteRequest

# Interface: DeleteRequest

## Extends

- [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest)

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`async`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#async) |
| <a id="bypasscustompluginexecution"></a> `bypassCustomPluginExecution?` | `boolean` | v.1.7.5+ If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs. | - |
| <a id="collection"></a> `collection?` | `string` | The name of the Entity Collection or Entity Logical name. | [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`collection`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#collection) |
| <a id="contentid"></a> `contentId?` | `string` | BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set. | - |
| <a id="fieldname"></a> `fieldName?` | `string` | Field name that needs to be cleared (for example File Field) | - |
| <a id="id"></a> ~~`id?`~~ | `string` | **Deprecated** Use "key" instead. A String representing the Primary Key(GUID) of the record. | [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`id`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#id) |
| <a id="ifmatch"></a> `ifmatch?` | `string` | Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests. | - |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id. | [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`impersonate`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates the user.A String representing the GUID value for the Azure active directory object id. | [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`impersonateAAD`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#impersonateaad) |
| <a id="key"></a> `key?` | `string` | A String representing collection record's Primary Key (GUID) or Alternate Key(s). | [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`key`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#key) |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`noCache`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#nocache) |
| <a id="partitionid"></a> `partitionId?` | `string` | v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage. | - |
| <a id="skipnamecheck"></a> `skipNameCheck?` | `boolean` | Skips the collection name check in DynamicsWebApi. | [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`skipNameCheck`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#skipnamecheck) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`timeout`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest).[`token`](../wiki/callbacks-DynamicsWebApi.Interface.CRUDRequest#token) |
