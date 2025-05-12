[dynamics-web-api](../wiki/v2-dynamics-web-api) / UpdateRequest

# Interface: UpdateRequest\<T\>

## Extends

- [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase)\<`T`\>

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `T` | `any` |

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="async"></a> `async?` | `boolean` | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously). | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`async`](../wiki/Interface.UpdateRequestBase#async) |
| <a id="bypasscustompluginexecution"></a> `bypassCustomPluginExecution?` | `boolean` | If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`bypassCustomPluginExecution`](../wiki/Interface.UpdateRequestBase#bypasscustompluginexecution) |
| <a id="collection"></a> `collection?` | `string` | A name of the Entity Collection or Entity Logical name. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`collection`](../wiki/Interface.UpdateRequestBase#collection) |
| <a id="contentid"></a> `contentId?` | `string` | BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`contentId`](../wiki/Interface.UpdateRequestBase#contentid) |
| <a id="data"></a> `data?` | `T` | A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single-valued navigation properties). | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`data`](../wiki/Interface.UpdateRequestBase#data) |
| <a id="duplicatedetection"></a> `duplicateDetection?` | `boolean` | Web API v9+ only! Boolean that enables duplicate detection. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`duplicateDetection`](../wiki/Interface.UpdateRequestBase#duplicatedetection) |
| <a id="expand"></a> `expand?` | [`Expand`](../wiki/Interface.Expand)[] | An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`expand`](../wiki/Interface.UpdateRequestBase#expand) |
| <a id="headers"></a> `headers?` | [`HeaderCollection`](../wiki/TypeAlias.HeaderCollection) | Headers to supply with a request. These headers will override configuraiton headers if the identical ones were set. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`headers`](../wiki/Interface.UpdateRequestBase#headers) |
| <a id="ifmatch"></a> `ifmatch?` | `string` | Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`ifmatch`](../wiki/Interface.UpdateRequestBase#ifmatch) |
| <a id="impersonate"></a> `impersonate?` | `string` | Impersonates a user based on their systemuserid by adding "MSCRMCallerID" header. A String representing the GUID value for the Dynamics 365 systemuserid. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`impersonate`](../wiki/Interface.UpdateRequestBase#impersonate) |
| <a id="impersonateaad"></a> `impersonateAAD?` | `string` | Impersonates a user based on their Azure Active Directory (AAD) object id by passing that value along with the header "CallerObjectId". A String should represent a GUID value. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`impersonateAAD`](../wiki/Interface.UpdateRequestBase#impersonateaad) |
| <a id="inchangeset"></a> `inChangeSet?` | `boolean` | Indicates if an operation must be included in a Change Set or not. Works in Batch Operations only. By default, it's "true", except for GET operations - they are not allowed in Change Sets. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`inChangeSet`](../wiki/Interface.UpdateRequestBase#inchangeset) |
| <a id="includeannotations"></a> `includeAnnotations?` | `string` | Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`includeAnnotations`](../wiki/Interface.UpdateRequestBase#includeannotations) |
| <a id="key"></a> `key?` | `string` | A String representing collection record's Primary Key (GUID) or Alternate Key(s). | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`key`](../wiki/Interface.UpdateRequestBase#key) |
| <a id="mergelabels"></a> `mergeLabels?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'MSCRM.MergeLabels: true'. Default value is 'false' | - |
| <a id="metadataattributetype"></a> `metadataAttributeType?` | `string` | Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata). | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`metadataAttributeType`](../wiki/Interface.UpdateRequestBase#metadataattributetype) |
| <a id="navigationproperty"></a> `navigationProperty?` | `string` | A String representing the name of a single - valued navigation property. Useful when needed to retrieve information about a related record in a single request. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`navigationProperty`](../wiki/Interface.UpdateRequestBase#navigationproperty) |
| <a id="navigationpropertykey"></a> `navigationPropertyKey?` | `string` | A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata). | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`navigationPropertyKey`](../wiki/Interface.UpdateRequestBase#navigationpropertykey) |
| <a id="nocache"></a> `noCache?` | `boolean` | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`noCache`](../wiki/Interface.UpdateRequestBase#nocache) |
| <a id="partitionid"></a> `partitionId?` | `string` | A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`partitionId`](../wiki/Interface.UpdateRequestBase#partitionid) |
| <a id="queryparams"></a> `queryParams?` | `string`[] | Custom query parameters. Can be used to set parameter aliases for "$filter" and "$orderBy". Important! These parameters ARE NOT URI encoded! | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`queryParams`](../wiki/Interface.UpdateRequestBase#queryparams) |
| <a id="returnrepresentation"></a> `returnRepresentation?` | `boolean` | Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`returnRepresentation`](../wiki/Interface.UpdateRequestBase#returnrepresentation) |
| <a id="select"></a> `select?` | `string`[] | An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`select`](../wiki/Interface.UpdateRequestBase#select) |
| <a id="signal"></a> `signal?` | `AbortSignal` | The AbortSignal interface represents a signal object that allows you to communicate with a DOM request and abort it if required via an AbortController object. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`signal`](../wiki/Interface.UpdateRequestBase#signal) |
| <a id="tag"></a> `tag?` | `string` | Use this parameter to include a shared variable value that is accessible within a plug-in. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`tag`](../wiki/Interface.UpdateRequestBase#tag) |
| <a id="timeout"></a> `timeout?` | `number` | Sets a number of milliseconds before a request times out. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`timeout`](../wiki/Interface.UpdateRequestBase#timeout) |
| <a id="token"></a> `token?` | `string` | Authorization Token. If set, onTokenRefresh will not be called. | [`UpdateRequestBase`](../wiki/Interface.UpdateRequestBase).[`token`](../wiki/Interface.UpdateRequestBase#token) |
