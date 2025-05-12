[dynamics-web-api](../wiki/v2-dynamics-web-api) / CreateWithRepresentationRequest

# Interface: CreateWithRepresentationRequest\<TData\>

## Extends

- `Omit`\<[`CreateRequest`](../wiki/Interface.CreateRequest)\<`TData`\>, `"returnRepresentation"`\>

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `TData` | `any` |

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | `Omit.async` |
| <a id="bypasscustompluginexecution"></a> `bypassCustomPluginExecution?` | `boolean` | If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs. | `Omit.bypassCustomPluginExecution` |
| <a id="collection"></a> `collection?` | `string` | A name of the Entity Collection or Entity Logical name. | `Omit.collection` |
| <a id="contentid"></a> `contentId?` | `string` | BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set. | `Omit.contentId` |
| <a id="data"></a> `data?` | `TData` | A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties). | `Omit.data` |
| <a id="duplicatedetection"></a> `duplicateDetection?` | `boolean` | Web API v9+ only! Boolean that enables duplicate detection. | `Omit.duplicateDetection` |
| <a id="expand"></a> `expand?` | `string` \| [`Expand`](../wiki/Interface.Expand)[] | An array of Expand Objects representing the $expand OData System Query Option value to control which related records are also returned. Can also accept a string. | `Omit.expand` |
| <a id="headers"></a> `headers?` | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. | `Omit.headers` |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. | `Omit.impersonate` |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. | `Omit.impersonateAAD` |
| <a id="inchangeset"></a> `inChangeSet?` | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. | `Omit.inChangeSet` |
| <a id="includeannotations"></a> `includeAnnotations?` | `string` | Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types. | `Omit.includeAnnotations` |
| <a id="key"></a> `key?` | `string` | A String representing collection record's Primary Key (GUID) or Alternate Key(s). | `Omit.key` |
| <a id="navigationproperty"></a> `navigationProperty?` | `string` | A String representing the name of a single - valued navigation property. Useful when needed to retrieve information about a related record in a single request. | `Omit.navigationProperty` |
| <a id="navigationpropertykey"></a> `navigationPropertyKey?` | `string` | A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata). | `Omit.navigationPropertyKey` |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | `Omit.noCache` |
| <a id="partitionid"></a> `partitionId?` | `string` | A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage. | `Omit.partitionId` |
| <a id="queryparams"></a> `queryParams?` | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | `Omit.queryParams` |
| <a id="returnrepresentation"></a> `returnRepresentation` | `true` | - | - |
| <a id="select"></a> `select?` | `string`[] | An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned. | `Omit.select` |
| <a id="signal"></a> `signal?` | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. | `Omit.signal` |
| <a id="tag"></a> `tag?` | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. | `Omit.tag` |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | `Omit.timeout` |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | `Omit.token` |
