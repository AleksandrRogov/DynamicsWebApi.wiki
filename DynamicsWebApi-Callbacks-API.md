## Modules

<dl>
<dt><a href="#module_dynamics-web-api">dynamics-web-api</a></dt>
<dd><p>Microsoft Dynamics CRM Web API helper library written in JavaScript.
It is compatible with: Dynamics 365 (online), Dynamics 365 (on-premise), Dynamics CRM 2016, Dynamics CRM Online.</p>
</dd>
</dl>

## Classes

<dl>
<dt><a href="#DynamicsWebApi">DynamicsWebApi</a></dt>
<dd></dd>
</dl>

## Typedefs

<dl>
<dt><a href="#DWAConfig">DWAConfig</a> : <code>object</code></dt>
<dd><p>Configuration object for DynamicsWebApi</p>
</dd>
<dt><a href="#DWARequest">DWARequest</a> : <code>Object</code></dt>
<dd><p>Dynamics Web Api Request</p>
</dd>
</dl>

<a name="module_dynamics-web-api"></a>

## dynamics-web-api
Microsoft Dynamics CRM Web API helper library written in JavaScript.It is compatible with: Dynamics 365 (online), Dynamics 365 (on-premise), Dynamics CRM 2016, Dynamics CRM Online.

<a name="DynamicsWebApi"></a>

## DynamicsWebApi
**Kind**: global class  

* [DynamicsWebApi](#DynamicsWebApi)
    * [new DynamicsWebApi([config])](#new_DynamicsWebApi_new)
    * [.retrieveMultipleRequest](#DynamicsWebApi+retrieveMultipleRequest)
    * [.fetch](#DynamicsWebApi+fetch)
    * [.executeFetchXml](#DynamicsWebApi+executeFetchXml)
    * [.fetchAll](#DynamicsWebApi+fetchAll)
    * [.executeFetchXmlAll](#DynamicsWebApi+executeFetchXmlAll)
    * [.utility](#DynamicsWebApi+utility)
        * [.getCollectionName](#DynamicsWebApi+utility.getCollectionName) ⇒ <code>string</code>
    * [.setConfig(config)](#DynamicsWebApi+setConfig)
    * [.createRequest(request, successCallback, errorCallback)](#DynamicsWebApi+createRequest)
    * [.create(object, collection, successCallback, errorCallback, [prefer], [select])](#DynamicsWebApi+create)
    * [.updateRequest(request, successCallback, errorCallback)](#DynamicsWebApi+updateRequest)
    * [.update(key, collection, object, successCallback, errorCallback, [prefer], [select])](#DynamicsWebApi+update)
    * [.updateSingleProperty(key, collection, keyValuePair, successCallback, errorCallback, [prefer], [select])](#DynamicsWebApi+updateSingleProperty)
    * [.deleteRequest(request, successCallback, errorCallback)](#DynamicsWebApi+deleteRequest)
    * [.deleteRecord(key, collection, successCallback, errorCallback, [propertyName])](#DynamicsWebApi+deleteRecord)
    * [.retrieveRequest(request, successCallback, errorCallback)](#DynamicsWebApi+retrieveRequest)
    * [.retrieve(key, collection, successCallback, errorCallback, [select], [expand])](#DynamicsWebApi+retrieve)
    * [.upsertRequest(request, successCallback, errorCallback)](#DynamicsWebApi+upsertRequest)
    * [.upsert(key, collection, object, successCallback, errorCallback, [prefer], [select])](#DynamicsWebApi+upsert)
    * [.count(collection, successCallback, errorCallback, [filter])](#DynamicsWebApi+count)
    * [.countAll(collection, successCallback, errorCallback, [filter], [select])](#DynamicsWebApi+countAll)
    * [.retrieveMultiple(collection, successCallback, errorCallback, [select], [filter], [nextPageLink])](#DynamicsWebApi+retrieveMultiple)
    * [.retrieveAll(collection, successCallback, errorCallback, [select], [filter])](#DynamicsWebApi+retrieveAll)
    * [.retrieveAllRequest(request, successCallback, errorCallback)](#DynamicsWebApi+retrieveAllRequest)
    * [.associate(collection, primaryKey, relationshipName, relatedCollection, relatedKey, successCallback, errorCallback, [impersonateUserId])](#DynamicsWebApi+associate)
    * [.disassociate(collection, primaryKey, relationshipName, relatedKey, successCallback, errorCallback, [impersonateUserId])](#DynamicsWebApi+disassociate)
    * [.associateSingleValued(collection, key, singleValuedNavigationPropertyName, relatedCollection, relatedKey, successCallback, errorCallback, [impersonateUserId])](#DynamicsWebApi+associateSingleValued)
    * [.disassociateSingleValued(collection, key, singleValuedNavigationPropertyName, successCallback, errorCallback, [impersonateUserId])](#DynamicsWebApi+disassociateSingleValued)
    * [.executeUnboundFunction(functionName, successCallback, errorCallback, [parameters], [impersonateUserId])](#DynamicsWebApi+executeUnboundFunction)
    * [.executeBoundFunction(id, collection, functionName, successCallback, errorCallback, [parameters], [impersonateUserId])](#DynamicsWebApi+executeBoundFunction)
    * [.executeUnboundAction(actionName, [requestObject], successCallback, errorCallback, [impersonateUserId])](#DynamicsWebApi+executeUnboundAction)
    * [.executeBoundAction(id, collection, actionName, [requestObject], successCallback, errorCallback, [impersonateUserId])](#DynamicsWebApi+executeBoundAction)
    * [.createEntity(entityDefinition, successCallback, errorCallback)](#DynamicsWebApi+createEntity)
    * [.updateEntity(entityDefinition, successCallback, errorCallback, [mergeLabels])](#DynamicsWebApi+updateEntity)
    * [.retrieveEntity(entityKey, successCallback, errorCallback, [select], [expand])](#DynamicsWebApi+retrieveEntity)
    * [.retrieveEntities(successCallback, errorCallback, [select], [filter])](#DynamicsWebApi+retrieveEntities)
    * [.createAttribute(entityKey, attributeDefinition, successCallback, errorCallback)](#DynamicsWebApi+createAttribute)
    * [.updateAttribute(entityKey, attributeDefinition, successCallback, errorCallback, [attributeType], [mergeLabels])](#DynamicsWebApi+updateAttribute)
    * [.retrieveAttributes(entityKey, successCallback, errorCallback, [attributeType], [select], [filter], [expand])](#DynamicsWebApi+retrieveAttributes)
    * [.retrieveAttribute(entityKey, attributeKey, successCallback, errorCallback, [attributeType], [select], [expand])](#DynamicsWebApi+retrieveAttribute)
    * [.createRelationship(relationshipDefinition, successCallback, errorCallback)](#DynamicsWebApi+createRelationship)
    * [.updateRelationship(relationshipDefinition, successCallback, errorCallback, [relationshipType], [mergeLabels])](#DynamicsWebApi+updateRelationship)
    * [.deleteRelationship(metadataId, successCallback, errorCallback)](#DynamicsWebApi+deleteRelationship)
    * [.retrieveRelationships(successCallback, errorCallback, [relationshipType], [select], [filter])](#DynamicsWebApi+retrieveRelationships)
    * [.retrieveRelationship(metadataId, successCallback, errorCallback, [relationshipType], [select])](#DynamicsWebApi+retrieveRelationship)
    * [.createGlobalOptionSet(globalOptionSetDefinition, successCallback, errorCallback)](#DynamicsWebApi+createGlobalOptionSet)
    * [.updateGlobalOptionSet(globalOptionSetDefinition, successCallback, errorCallback, [mergeLabels])](#DynamicsWebApi+updateGlobalOptionSet)
    * [.deleteGlobalOptionSet(globalOptionSetKey, successCallback, errorCallback)](#DynamicsWebApi+deleteGlobalOptionSet)
    * [.retrieveGlobalOptionSet(globalOptionSetKey, successCallback, errorCallback, [castType], [select])](#DynamicsWebApi+retrieveGlobalOptionSet)
    * [.retrieveGlobalOptionSets(successCallback, errorCallback, [castType], [select])](#DynamicsWebApi+retrieveGlobalOptionSets)
    * [.startBatch()](#DynamicsWebApi+startBatch)
    * [.executeBatch(successCallback, errorCallback)](#DynamicsWebApi+executeBatch)
    * [.initializeInstance([config])](#DynamicsWebApi+initializeInstance) ⇒ [<code>DynamicsWebApi</code>](#DynamicsWebApi)

<a name="new_DynamicsWebApi_new"></a>

### new DynamicsWebApi([config])
Constructor.


| Param | Type | Description |
| --- | --- | --- |
| [config] | [<code>DWAConfig</code>](#DWAConfig) | configuration object |

**Example**  
```js
var dynamicsWebApi = new DynamicsWebApi();
```
**Example**  
```js
var dynamicsWebApi = new DynamicsWebApi({ webApiVersion: '9.0' });
```
**Example**  
```js
var dynamicsWebApi = new DynamicsWebApi({   webApiUrl: 'https:/myorg.api.crm.dynamics.com/api/data/v9.0/',   includeAnnotations: 'OData.Community.Display.V1.FormattedValue'});
```
<a name="DynamicsWebApi+retrieveMultipleRequest"></a>

### dynamicsWebApi.retrieveMultipleRequest
Sends an asynchronous request to retrieve records.

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [nextPageLink] | <code>string</code> | Use the value of the @odata.nextLink property with a new GET request to return the next page of data. Pass null to retrieveMultipleOptions. |

<a name="DynamicsWebApi+fetch"></a>

### dynamicsWebApi.fetch
Sends an asynchronous request to count records. Returns: DWA.Types.FetchXmlResponse

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| fetchXml | <code>string</code> | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [includeAnnotations] | <code>string</code> | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| [pageNumber] | <code>number</code> | Page number. |
| [pagingCookie] | <code>string</code> | Paging cookie. For retrieving the first page, pagingCookie should be null. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeFetchXml"></a>

### dynamicsWebApi.executeFetchXml
Sends an asynchronous request to count records. Returns: DWA.Types.FetchXmlResponse

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| fetchXml | <code>string</code> | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [includeAnnotations] | <code>string</code> | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| [pageNumber] | <code>number</code> | Page number. |
| [pagingCookie] | <code>string</code> | Paging cookie. For retrieving the first page, pagingCookie should be null. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+fetchAll"></a>

### dynamicsWebApi.fetchAll
Sends an asynchronous request to execute FetchXml to retrieve all records.

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| fetchXml | <code>string</code> | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [includeAnnotations] | <code>string</code> | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeFetchXmlAll"></a>

### dynamicsWebApi.executeFetchXmlAll
Sends an asynchronous request to execute FetchXml to retrieve all records.

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| fetchXml | <code>string</code> | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [includeAnnotations] | <code>string</code> | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+utility"></a>

### dynamicsWebApi.utility
DynamicsWebApi Utility helper class

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
<a name="DynamicsWebApi+utility.getCollectionName"></a>

#### dynamicsWebApi.utility.getCollectionName ⇒ <code>string</code>
Searches for a collection name by provided entity name in a cached entity metadata.The returned collection name can be null.

**Kind**: static property of [<code>utility</code>](#DynamicsWebApi+utility)  
**Returns**: <code>string</code> - a collection name  

| Param | Type | Description |
| --- | --- | --- |
| entityName | <code>string</code> | entity name |

<a name="DynamicsWebApi+setConfig"></a>

### dynamicsWebApi.setConfig(config)
Sets the configuration parameters for DynamicsWebApi helper.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| config | [<code>DWAConfig</code>](#DWAConfig) | configuration object |

**Example**  
```js
dynamicsWebApi.setConfig({ webApiVersion: '9.0' });
```
<a name="DynamicsWebApi+createRequest"></a>

### dynamicsWebApi.createRequest(request, successCallback, errorCallback)
Sends an asynchronous request to create a new record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

**Example**  
```js
var lead = {   subject: "Test WebAPI",   firstname: "Test",   lastname: "WebAPI",   jobtitle: "Title"};var request = {   entity: lead,   collection: "leads",   returnRepresentation: true}dynamicsWebApi.createRequest(request, function (response) {}, function (error) {});
```
<a name="DynamicsWebApi+create"></a>

### dynamicsWebApi.create(object, collection, successCallback, errorCallback, [prefer], [select])
Sends an asynchronous request to create a new record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| object | <code>Object</code> | A JavaScript object valid for create operations. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [prefer] | <code>string</code> \| <code>Array</code> | Sets a Prefer header value. For example: ['retrun=representation', 'odata.include-annotations="*"']. |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |

**Example**  
```js
var lead = {   subject: "Test WebAPI",   firstname: "Test",   lastname: "WebAPI",   jobtitle: "Title"};dynamicsWebApi.create(lead, "leads", function (id) {}, function (error) {});
```
<a name="DynamicsWebApi+updateRequest"></a>

### dynamicsWebApi.updateRequest(request, successCallback, errorCallback)
Sends an asynchronous request to update a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+update"></a>

### dynamicsWebApi.update(key, collection, object, successCallback, errorCallback, [prefer], [select])
Sends an asynchronous request to update a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> | A String representing the GUID value or Alternate Key(s) for the record to update. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| object | <code>Object</code> | A JavaScript object valid for update operations. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [prefer] | <code>string</code> \| <code>Array</code> | If set to "return=representation" the function will return an updated object |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |

<a name="DynamicsWebApi+updateSingleProperty"></a>

### dynamicsWebApi.updateSingleProperty(key, collection, keyValuePair, successCallback, errorCallback, [prefer], [select])
Sends an asynchronous request to update a single value in the record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> | A String representing the GUID value or Alternate Key(s) for the record to update. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| keyValuePair | <code>Object</code> | keyValuePair object with a logical name of the field as a key and a value to update with. Example: {subject: "Update Record"} |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [prefer] | <code>string</code> \| <code>Array</code> | If set to "return=representation" the function will return an updated object |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |

<a name="DynamicsWebApi+deleteRequest"></a>

### dynamicsWebApi.deleteRequest(request, successCallback, errorCallback)
Sends an asynchronous request to delete a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+deleteRecord"></a>

### dynamicsWebApi.deleteRecord(key, collection, successCallback, errorCallback, [propertyName])
Sends an asynchronous request to delete a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> | A String representing the GUID value or Alternate Key(s) for the record to delete. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [propertyName] | <code>string</code> | The name of the property which needs to be emptied. Instead of removing a whole record only the specified property will be cleared. |

<a name="DynamicsWebApi+retrieveRequest"></a>

### dynamicsWebApi.retrieveRequest(request, successCallback, errorCallback)
Sends an asynchronous request to retrieve a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+retrieve"></a>

### dynamicsWebApi.retrieve(key, collection, successCallback, errorCallback, [select], [expand])
Sends an asynchronous request to retrieve a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> | A String representing the GUID value or Alternate Key(s) for the record to retrieve. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |
| [expand] | <code>string</code> \| <code>Array</code> | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

<a name="DynamicsWebApi+upsertRequest"></a>

### dynamicsWebApi.upsertRequest(request, successCallback, errorCallback)
Sends an asynchronous request to upsert a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+upsert"></a>

### dynamicsWebApi.upsert(key, collection, object, successCallback, errorCallback, [prefer], [select])
Sends an asynchronous request to upsert a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> | A String representing the GUID value or Alternate Key(s) for the record to upsert. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| object | <code>Object</code> | A JavaScript object valid for update operations. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [prefer] | <code>string</code> \| <code>Array</code> | If set to "return=representation" the function will return an updated object |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |

<a name="DynamicsWebApi+count"></a>

### dynamicsWebApi.count(collection, successCallback, errorCallback, [filter])
Sends an asynchronous request to count records. IMPORTANT! The count value does not represent the total number of entities in the system. It is limited by the maximum number of entities that can be returned. Returns: Number

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which entities will be returned. |

<a name="DynamicsWebApi+countAll"></a>

### dynamicsWebApi.countAll(collection, successCallback, errorCallback, [filter], [select])
Sends an asynchronous request to count records. Returns: Number

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which entities will be returned. |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |

<a name="DynamicsWebApi+retrieveMultiple"></a>

### dynamicsWebApi.retrieveMultiple(collection, successCallback, errorCallback, [select], [filter], [nextPageLink])
Sends an asynchronous request to retrieve records.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which entities will be returned. |
| [nextPageLink] | <code>string</code> | Use the value of the @odata.nextLink property with a new GET request to return the next page of data. Pass null to retrieveMultipleOptions. |

<a name="DynamicsWebApi+retrieveAll"></a>

### dynamicsWebApi.retrieveAll(collection, successCallback, errorCallback, [select], [filter])
Sends an asynchronous request to retrieve all records.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which entities will be returned. |

<a name="DynamicsWebApi+retrieveAllRequest"></a>

### dynamicsWebApi.retrieveAllRequest(request, successCallback, errorCallback)
Sends an asynchronous request to retrieve all records.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+associate"></a>

### dynamicsWebApi.associate(collection, primaryKey, relationshipName, relatedCollection, relatedKey, successCallback, errorCallback, [impersonateUserId])
Associate for a collection-valued navigation property. (1:N or N:N)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | Primary Entity Collection name or Entity Name. |
| primaryKey | <code>string</code> | Primary entity record id. |
| relationshipName | <code>string</code> | Relationship name. |
| relatedCollection | <code>string</code> | Related Entity Collection name or Entity Name. |
| relatedKey | <code>string</code> | Related entity record id. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+disassociate"></a>

### dynamicsWebApi.disassociate(collection, primaryKey, relationshipName, relatedKey, successCallback, errorCallback, [impersonateUserId])
Disassociate for a collection-valued navigation property.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | Primary Entity Collection name or Entity Name. |
| primaryKey | <code>string</code> | Primary entity record id. |
| relationshipName | <code>string</code> | Relationship name. |
| relatedKey | <code>string</code> | Related entity record id. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+associateSingleValued"></a>

### dynamicsWebApi.associateSingleValued(collection, key, singleValuedNavigationPropertyName, relatedCollection, relatedKey, successCallback, errorCallback, [impersonateUserId])
Associate for a single-valued navigation property. (1:N)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| key | <code>string</code> | Entity record Id that contains an attribute. |
| singleValuedNavigationPropertyName | <code>string</code> | Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| relatedCollection | <code>string</code> | Related collection name that the lookup (attribute) points to. |
| relatedKey | <code>string</code> | Related entity record id that needs to be associated. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+disassociateSingleValued"></a>

### dynamicsWebApi.disassociateSingleValued(collection, key, singleValuedNavigationPropertyName, successCallback, errorCallback, [impersonateUserId])
Removes a reference to an entity for a single-valued navigation property. (1:N)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| key | <code>string</code> | Entity record Id that contains an attribute. |
| singleValuedNavigationPropertyName | <code>string</code> | Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeUnboundFunction"></a>

### dynamicsWebApi.executeUnboundFunction(functionName, successCallback, errorCallback, [parameters], [impersonateUserId])
Executes an unbound function (not bound to a particular entity record)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| functionName | <code>string</code> | The name of the function. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [parameters] | <code>Object</code> | Function's input parameters. Example: { param1: "test", param2: 3 }. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeBoundFunction"></a>

### dynamicsWebApi.executeBoundFunction(id, collection, functionName, successCallback, errorCallback, [parameters], [impersonateUserId])
Executes a bound function

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> | A String representing the GUID value for the record. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| functionName | <code>string</code> | The name of the function. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [parameters] | <code>Object</code> | Function's input parameters. Example: { param1: "test", param2: 3 }. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeUnboundAction"></a>

### dynamicsWebApi.executeUnboundAction(actionName, [requestObject], successCallback, errorCallback, [impersonateUserId])
Executes an unbound Web API action (not bound to a particular entity record)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| actionName | <code>string</code> | The name of the Web API action. |
| [requestObject] | <code>Object</code> | Action request body object. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeBoundAction"></a>

### dynamicsWebApi.executeBoundAction(id, collection, actionName, [requestObject], successCallback, errorCallback, [impersonateUserId])
Executes a bound Web API action (bound to a particular entity record)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> | A String representing the GUID value for the record. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| actionName | <code>string</code> | The name of the Web API action. |
| [requestObject] | <code>Object</code> | Action request body object. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+createEntity"></a>

### dynamicsWebApi.createEntity(entityDefinition, successCallback, errorCallback)
Sends an asynchronous request to create an entity definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| entityDefinition | <code>string</code> | Entity Definition. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+updateEntity"></a>

### dynamicsWebApi.updateEntity(entityDefinition, successCallback, errorCallback, [mergeLabels])
Sends an asynchronous request to update an entity definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| entityDefinition | <code>string</code> | Entity Definition. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [mergeLabels] | <code>boolean</code> | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

<a name="DynamicsWebApi+retrieveEntity"></a>

### dynamicsWebApi.retrieveEntity(entityKey, successCallback, errorCallback, [select], [expand])
Sends an asynchronous request to retrieve a specific entity definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| entityKey | <code>string</code> | The Entity MetadataId or Alternate Key (such as LogicalName). |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [expand] | <code>string</code> \| <code>Array</code> | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

<a name="DynamicsWebApi+retrieveEntities"></a>

### dynamicsWebApi.retrieveEntities(successCallback, errorCallback, [select], [filter])
Sends an asynchronous request to retrieve entity definitions.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which entity definitions will be returned. |

<a name="DynamicsWebApi+createAttribute"></a>

### dynamicsWebApi.createAttribute(entityKey, attributeDefinition, successCallback, errorCallback)
Sends an asynchronous request to create an attribute.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| entityKey | <code>string</code> | The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeDefinition | <code>Object</code> | Object that describes the attribute. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+updateAttribute"></a>

### dynamicsWebApi.updateAttribute(entityKey, attributeDefinition, successCallback, errorCallback, [attributeType], [mergeLabels])
Sends an asynchronous request to update an attribute.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| entityKey | <code>string</code> | The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeDefinition | <code>Object</code> | Object that describes the attribute. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [attributeType] | <code>string</code> | Use this parameter to cast the Attribute to a specific type. |
| [mergeLabels] | <code>boolean</code> | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

<a name="DynamicsWebApi+retrieveAttributes"></a>

### dynamicsWebApi.retrieveAttributes(entityKey, successCallback, errorCallback, [attributeType], [select], [filter], [expand])
Sends an asynchronous request to retrieve attribute metadata for a specified entity definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| entityKey | <code>string</code> | The Entity MetadataId or Alternate Key (such as LogicalName). |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [attributeType] | <code>string</code> | Use this parameter to cast the Attributes to a specific type. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which attribute definitions will be returned. |
| [expand] | <code>string</code> \| <code>Array</code> | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

<a name="DynamicsWebApi+retrieveAttribute"></a>

### dynamicsWebApi.retrieveAttribute(entityKey, attributeKey, successCallback, errorCallback, [attributeType], [select], [expand])
Sends an asynchronous request to retrieve a specific attribute metadata for a specified entity definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| entityKey | <code>string</code> | The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeKey | <code>string</code> | The Attribute Metadata id. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [attributeType] | <code>string</code> | Use this parameter to cast the Attribute to a specific type. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [expand] | <code>string</code> \| <code>Array</code> | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

<a name="DynamicsWebApi+createRelationship"></a>

### dynamicsWebApi.createRelationship(relationshipDefinition, successCallback, errorCallback)
Sends an asynchronous request to create a relationship definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| relationshipDefinition | <code>string</code> | Relationship Definition. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+updateRelationship"></a>

### dynamicsWebApi.updateRelationship(relationshipDefinition, successCallback, errorCallback, [relationshipType], [mergeLabels])
Sends an asynchronous request to update a relationship definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| relationshipDefinition | <code>string</code> | Relationship Definition. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [relationshipType] | <code>string</code> | Use this parameter to cast the Relationship to a specific type. |
| [mergeLabels] | <code>boolean</code> | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

<a name="DynamicsWebApi+deleteRelationship"></a>

### dynamicsWebApi.deleteRelationship(metadataId, successCallback, errorCallback)
Sends an asynchronous request to delete a relationship definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| metadataId | <code>string</code> | A String representing the GUID value. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+retrieveRelationships"></a>

### dynamicsWebApi.retrieveRelationships(successCallback, errorCallback, [relationshipType], [select], [filter])
Sends an asynchronous request to retrieve relationship definitions.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [relationshipType] | <code>string</code> | Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which relationships will be returned. |

<a name="DynamicsWebApi+retrieveRelationship"></a>

### dynamicsWebApi.retrieveRelationship(metadataId, successCallback, errorCallback, [relationshipType], [select])
Sends an asynchronous request to retrieve a specific relationship definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| metadataId | <code>string</code> | String representing the Metadata Id GUID. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [relationshipType] | <code>string</code> | Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |

<a name="DynamicsWebApi+createGlobalOptionSet"></a>

### dynamicsWebApi.createGlobalOptionSet(globalOptionSetDefinition, successCallback, errorCallback)
Sends an asynchronous request to create a Global Option Set definition

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| globalOptionSetDefinition | <code>string</code> | Global Option Set Definition. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+updateGlobalOptionSet"></a>

### dynamicsWebApi.updateGlobalOptionSet(globalOptionSetDefinition, successCallback, errorCallback, [mergeLabels])
Sends an asynchronous request to update a Global Option Set.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| globalOptionSetDefinition | <code>string</code> | Global Option Set Definition. |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [mergeLabels] | <code>boolean</code> | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

<a name="DynamicsWebApi+deleteGlobalOptionSet"></a>

### dynamicsWebApi.deleteGlobalOptionSet(globalOptionSetKey, successCallback, errorCallback)
Sends an asynchronous request to delete a Global Option Set.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| globalOptionSetKey | <code>string</code> | A String representing the GUID value or Alternate Key (such as Name). |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+retrieveGlobalOptionSet"></a>

### dynamicsWebApi.retrieveGlobalOptionSet(globalOptionSetKey, successCallback, errorCallback, [castType], [select])
Sends an asynchronous request to retrieve Global Option Set definitions.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| globalOptionSetKey | <code>string</code> | The Global Option Set MetadataID or Alternate Key (such as Name). |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [castType] | <code>string</code> | Use this parameter to cast a Global Option Set to a specific type. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned |

<a name="DynamicsWebApi+retrieveGlobalOptionSets"></a>

### dynamicsWebApi.retrieveGlobalOptionSets(successCallback, errorCallback, [castType], [select])
Sends an asynchronous request to retrieve Global Option Set definitions.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |
| [castType] | <code>string</code> | Use this parameter to cast a Global Option Set to a specific type. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned |

<a name="DynamicsWebApi+startBatch"></a>

### dynamicsWebApi.startBatch()
Starts a batch request.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
<a name="DynamicsWebApi+executeBatch"></a>

### dynamicsWebApi.executeBatch(successCallback, errorCallback)
Executes a batch request. Please call DynamicsWebApi.startBatch() first to start a batch request.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  

| Param | Type | Description |
| --- | --- | --- |
| successCallback | <code>function</code> | The function that will be passed through and be called by a successful response. |
| errorCallback | <code>function</code> | The function that will be passed through and be called by a failed response. |

<a name="DynamicsWebApi+initializeInstance"></a>

### dynamicsWebApi.initializeInstance([config]) ⇒ [<code>DynamicsWebApi</code>](#DynamicsWebApi)
Creates a new instance of DynamicsWebApi

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: [<code>DynamicsWebApi</code>](#DynamicsWebApi) - The new instance of a DynamicsWebApi  

| Param | Type | Description |
| --- | --- | --- |
| [config] | [<code>DWAConfig</code>](#DWAConfig) | configuration object. |

<a name="DWAConfig"></a>

## DWAConfig : <code>object</code>
Configuration object for DynamicsWebApi

**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| webApiUrl | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |
| webApiVersion | <code>string</code> | The version of Web API to use, for example: "8.1" |
| impersonate | <code>string</code> | A String representing a URL to Web API (webApiVersion not required if webApiUrl specified) [not used inside of CRM] |
| onTokenRefresh | <code>function</code> | A function that is called when a security token needs to be refreshed. |
| includeAnnotations | <code>string</code> | Sets Prefer header with value "odata.include-annotations=" and the specified annotation. Annotations provide additional information about lookups, options sets and other complex attribute types. |
| maxPageSize | <code>string</code> | Sets the odata.maxpagesize preference value to request the number of entities returned in the response. |
| returnRepresentation | <code>boolean</code> | Sets Prefer header request with value "return=representation". Use this property to return just created or updated entity in a single request. |
| useEntityNames | <code>boolean</code> | Indicates whether to use Entity Logical Names instead of Collection Logical Names. |

<a name="DWARequest"></a>

## DWARequest : <code>Object</code>
Dynamics Web Api Request

**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| async | <code>boolean</code> | XHR requests only! Indicates whether the requests should be made synchronously or asynchronously. Default value is 'true' (asynchronously). |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| id | <code>string</code> | A String representing the Primary Key (GUID) of the record. |
| select | <code>Array</code> | An Array (of Strings) representing the $select OData System Query Option to control which attributes will be returned. |
| expand | <code>Array</code> | An array of Expand Objects (described below the table) representing the $expand OData System Query Option value to control which related records are also returned. |
| key | <code>string</code> | A String representing collection record's Primary Key (GUID) or Alternate Key(s). |
| filter | <code>string</code> | Use the $filter system query option to set criteria for which entities will be returned. |
| maxPageSize | <code>number</code> | Sets the odata.maxpagesize preference value to request the number of entities returned in the response. |
| count | <code>boolean</code> | Boolean that sets the $count system query option with a value of true to include a count of entities that match the filter criteria up to 5000 (per page). Do not use $top with $count! |
| top | <code>number</code> | Limit the number of results returned by using the $top system query option. Do not use $top with $count! |
| orderBy | <code>Array</code> | An Array (of Strings) representing the order in which items are returned using the $orderby system query option. Use the asc or desc suffix to specify ascending or descending order respectively. The default is ascending if the suffix isn't applied. |
| includeAnnotations | <code>string</code> | Sets Prefer header with value "odata.include-annotations=" and the specified annotation. Annotations provide additional information about lookups, options sets and other complex attribute types. |
| ifmatch | <code>string</code> | Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests. |
| ifnonematch | <code>string</code> | Sets If-None-Match header value that enables to use conditional retrieval in applicable requests. |
| returnRepresentation | <code>boolean</code> | Sets Prefer header request with value "return=representation". Use this property to return just created or updated entity in a single request. |
| entity | <code>Object</code> | A JavaScript object with properties corresponding to the logical name of entity attributes (exceptions are lookups and single-valued navigation properties). |
| impersonate | <code>string</code> | Impersonates the user. A String representing the GUID value for the Dynamics 365 system user id. |
| navigationProperty | <code>string</code> | A String representing the name of a single-valued navigation property. Useful when needed to retrieve information about a related record in a single request. |
| navigationPropertyKey | <code>string</code> | v.1.4.3+ A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata). |
| metadataAttributeType | <code>string</code> | v.1.4.3+ Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata). |
| noCache | <code>boolean</code> | If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'. Default value is 'false'. |
| savedQuery | <code>string</code> | A String representing the GUID value of the saved query. |
| userQuery | <code>string</code> | A String representing the GUID value of the user query. |
| mergeLabels | <code>boolean</code> | If set to 'true', DynamicsWebApi adds a request header 'MSCRM.MergeLabels: true'. Default value is 'false' |
| isBatch | <code>boolean</code> | If set to 'true', DynamicsWebApi treats a request as a part of a batch request. Call ExecuteBatch to execute all requests in a batch. Default value is 'false'. |

