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
    * [.retrieveMultipleRequest](#DynamicsWebApi+retrieveMultipleRequest) ⇒ <code>Promise</code>
    * [.fetch](#DynamicsWebApi+fetch) ⇒ <code>Promise</code>
    * [.executeFetchXml](#DynamicsWebApi+executeFetchXml) ⇒ <code>Promise</code>
    * [.fetchAll](#DynamicsWebApi+fetchAll) ⇒ <code>Promise</code>
    * [.executeFetchXmlAll](#DynamicsWebApi+executeFetchXmlAll) ⇒ <code>Promise</code>
    * [.utility](#DynamicsWebApi+utility)
        * [.getCollectionName](#DynamicsWebApi+utility.getCollectionName) ⇒ <code>string</code>
    * [.setConfig(config)](#DynamicsWebApi+setConfig)
    * [.createRequest(request)](#DynamicsWebApi+createRequest) ⇒ <code>Promise</code>
    * [.create(object, collection, [prefer], [select])](#DynamicsWebApi+create) ⇒ <code>Promise</code>
    * [.retrieveRequest(request)](#DynamicsWebApi+retrieveRequest) ⇒ <code>Promise</code>
    * [.retrieve(key, collection, [select], [expand])](#DynamicsWebApi+retrieve) ⇒ <code>Promise</code>
    * [.updateRequest(request)](#DynamicsWebApi+updateRequest) ⇒ <code>Promise</code>
    * [.update(key, collection, object, [prefer], [select])](#DynamicsWebApi+update) ⇒ <code>Promise</code>
    * [.updateSingleProperty(key, collection, keyValuePair, [prefer], [select])](#DynamicsWebApi+updateSingleProperty) ⇒ <code>Promise</code>
    * [.deleteRequest(request)](#DynamicsWebApi+deleteRequest) ⇒ <code>Promise</code>
    * [.deleteRecord(key, collection, [propertyName])](#DynamicsWebApi+deleteRecord) ⇒ <code>Promise</code>
    * [.upsertRequest(request)](#DynamicsWebApi+upsertRequest) ⇒ <code>Promise</code>
    * [.upsert(key, collection, object, [prefer], [select])](#DynamicsWebApi+upsert) ⇒ <code>Promise</code>
    * [.retrieveAllRequest(request)](#DynamicsWebApi+retrieveAllRequest) ⇒ <code>Promise</code>
    * [.count(collection, [filter])](#DynamicsWebApi+count) ⇒ <code>Promise</code>
    * [.countAll(collection, [filter], [select])](#DynamicsWebApi+countAll) ⇒ <code>Promise</code>
    * [.retrieveMultiple(collection, [select], [filter], [nextPageLink])](#DynamicsWebApi+retrieveMultiple) ⇒ <code>Promise</code>
    * [.retrieveAll(collection, [select], [filter])](#DynamicsWebApi+retrieveAll) ⇒ <code>Promise</code>
    * [.associate(collection, primaryKey, relationshipName, relatedCollection, relatedKey, [impersonateUserId])](#DynamicsWebApi+associate) ⇒ <code>Promise</code>
    * [.disassociate(collection, primaryKey, relationshipName, relatedKey, [impersonateUserId])](#DynamicsWebApi+disassociate) ⇒ <code>Promise</code>
    * [.associateSingleValued(collection, key, singleValuedNavigationPropertyName, relatedCollection, relatedKey, [impersonateUserId])](#DynamicsWebApi+associateSingleValued) ⇒ <code>Promise</code>
    * [.disassociateSingleValued(collection, key, singleValuedNavigationPropertyName, [impersonateUserId])](#DynamicsWebApi+disassociateSingleValued) ⇒ <code>Promise</code>
    * [.executeUnboundFunction(functionName, [parameters], [impersonateUserId])](#DynamicsWebApi+executeUnboundFunction) ⇒ <code>Promise</code>
    * [.executeBoundFunction(id, collection, functionName, [parameters], [impersonateUserId])](#DynamicsWebApi+executeBoundFunction) ⇒ <code>Promise</code>
    * [.executeUnboundAction(actionName, [requestObject], [impersonateUserId])](#DynamicsWebApi+executeUnboundAction) ⇒ <code>Promise</code>
    * [.executeBoundAction(id, collection, actionName, [requestObject], [impersonateUserId])](#DynamicsWebApi+executeBoundAction) ⇒ <code>Promise</code> \| <code>function</code>
    * [.createEntity(entityDefinition)](#DynamicsWebApi+createEntity) ⇒ <code>Promise</code>
    * [.updateEntity(entityDefinition, [mergeLabels])](#DynamicsWebApi+updateEntity) ⇒ <code>Promise</code>
    * [.retrieveEntity(entityKey, [select], [expand])](#DynamicsWebApi+retrieveEntity) ⇒ <code>Promise</code>
    * [.retrieveEntities([select], [filter])](#DynamicsWebApi+retrieveEntities) ⇒ <code>Promise</code>
    * [.createAttribute(entityKey, attributeDefinition)](#DynamicsWebApi+createAttribute) ⇒ <code>Promise</code>
    * [.updateAttribute(entityKey, attributeDefinition, [attributeType], [mergeLabels])](#DynamicsWebApi+updateAttribute) ⇒ <code>Promise</code>
    * [.retrieveAttributes(entityKey, [attributeType], [select], [filter], [expand])](#DynamicsWebApi+retrieveAttributes) ⇒ <code>Promise</code>
    * [.retrieveAttribute(entityKey, attributeKey, [attributeType], [select], [expand])](#DynamicsWebApi+retrieveAttribute) ⇒ <code>Promise</code>
    * [.createRelationship(relationshipDefinition)](#DynamicsWebApi+createRelationship) ⇒ <code>Promise</code>
    * [.updateRelationship(relationshipDefinition, [relationshipType], [mergeLabels])](#DynamicsWebApi+updateRelationship) ⇒ <code>Promise</code>
    * [.deleteRelationship(metadataId)](#DynamicsWebApi+deleteRelationship) ⇒ <code>Promise</code>
    * [.retrieveRelationships([relationshipType], [select], [filter])](#DynamicsWebApi+retrieveRelationships) ⇒ <code>Promise</code>
    * [.retrieveRelationship(metadataId, [relationshipType], [select])](#DynamicsWebApi+retrieveRelationship) ⇒ <code>Promise</code>
    * [.createGlobalOptionSet(globalOptionSetDefinition)](#DynamicsWebApi+createGlobalOptionSet) ⇒ <code>Promise</code>
    * [.updateGlobalOptionSet(globalOptionSetDefinition, [mergeLabels])](#DynamicsWebApi+updateGlobalOptionSet) ⇒ <code>Promise</code>
    * [.deleteGlobalOptionSet(globalOptionSetKey)](#DynamicsWebApi+deleteGlobalOptionSet) ⇒ <code>Promise</code>
    * [.retrieveGlobalOptionSet(globalOptionSetKey, [castType], [select])](#DynamicsWebApi+retrieveGlobalOptionSet) ⇒ <code>Promise</code>
    * [.retrieveGlobalOptionSets([castType], [select])](#DynamicsWebApi+retrieveGlobalOptionSets) ⇒ <code>Promise</code>
    * [.startBatch()](#DynamicsWebApi+startBatch)
    * [.executeBatch()](#DynamicsWebApi+executeBatch) ⇒ <code>Promise</code>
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

### dynamicsWebApi.retrieveMultipleRequest ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve records.

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |
| [nextPageLink] | <code>string</code> | Use the value of the @odata.nextLink property with a new GET request to return the next page of data. Pass null to retrieveMultipleOptions. |

<a name="DynamicsWebApi+fetch"></a>

### dynamicsWebApi.fetch ⇒ <code>Promise</code>
Sends an asynchronous request to execute FetchXml to retrieve records. Returns: DWA.Types.FetchXmlResponse

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| fetchXml | <code>string</code> | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| [includeAnnotations] | <code>string</code> | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| [pageNumber] | <code>number</code> | Page number. |
| [pagingCookie] | <code>string</code> | Paging cookie. For retrieving the first page, pagingCookie should be null. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeFetchXml"></a>

### dynamicsWebApi.executeFetchXml ⇒ <code>Promise</code>
Sends an asynchronous request to execute FetchXml to retrieve records. Returns: DWA.Types.FetchXmlResponse

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| fetchXml | <code>string</code> | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| [includeAnnotations] | <code>string</code> | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| [pageNumber] | <code>number</code> | Page number. |
| [pagingCookie] | <code>string</code> | Paging cookie. For retrieving the first page, pagingCookie should be null. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+fetchAll"></a>

### dynamicsWebApi.fetchAll ⇒ <code>Promise</code>
Sends an asynchronous request to execute FetchXml to retrieve all records.

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| fetchXml | <code>string</code> | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| [includeAnnotations] | <code>string</code> | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeFetchXmlAll"></a>

### dynamicsWebApi.executeFetchXmlAll ⇒ <code>Promise</code>
Sends an asynchronous request to execute FetchXml to retrieve all records.

**Kind**: instance property of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| fetchXml | <code>string</code> | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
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

### dynamicsWebApi.createRequest(request) ⇒ <code>Promise</code>
Sends an asynchronous request to create a new record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |

**Example**  
```js
var lead = {   subject: "Test WebAPI",   firstname: "Test",   lastname: "WebAPI",   jobtitle: "Title"};var request = {   entity: lead,   collection: "leads",   returnRepresentation: true}dynamicsWebApi.createRequest(request).then(function (response) {}).catch(function (error) {});
```
<a name="DynamicsWebApi+create"></a>

### dynamicsWebApi.create(object, collection, [prefer], [select]) ⇒ <code>Promise</code>
Sends an asynchronous request to create a new record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| object | <code>Object</code> | A JavaScript object valid for create operations. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| [prefer] | <code>string</code> \| <code>Array</code> | Sets a Prefer header value. For example: ['retrun=representation', 'odata.include-annotations="*"'] |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |

**Example**  
```js
var lead = {   subject: "Test WebAPI",   firstname: "Test",   lastname: "WebAPI",   jobtitle: "Title"};dynamicsWebApi.create(lead, "leads").then(function (id) {}).catch(function (error) {});
```
<a name="DynamicsWebApi+retrieveRequest"></a>

### dynamicsWebApi.retrieveRequest(request) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |

**Example**  
```js
var request = {   key: '7d577253-3ef0-4a0a-bb7f-8335c2596e70',   collection: "leads",   select: ["fullname", "subject"],   ifnonematch: 'W/"468026"',   includeAnnotations: "OData.Community.Display.V1.FormattedValue"};dynamicsWebApi.retrieveRequest(request).then(function (response) {}).catch(function (error) {});
```
<a name="DynamicsWebApi+retrieve"></a>

### dynamicsWebApi.retrieve(key, collection, [select], [expand]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> | A String representing the GUID value or Aternate Key for the record to retrieve. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |
| [expand] | <code>string</code> \| <code>Array</code> | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

<a name="DynamicsWebApi+updateRequest"></a>

### dynamicsWebApi.updateRequest(request) ⇒ <code>Promise</code>
Sends an asynchronous request to update a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |

<a name="DynamicsWebApi+update"></a>

### dynamicsWebApi.update(key, collection, object, [prefer], [select]) ⇒ <code>Promise</code>
Sends an asynchronous request to update a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> | A String representing the GUID value or Alternate Key for the record to update. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| object | <code>Object</code> | A JavaScript object valid for update operations. |
| [prefer] | <code>string</code> | If set to "return=representation" the function will return an updated object |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |

<a name="DynamicsWebApi+updateSingleProperty"></a>

### dynamicsWebApi.updateSingleProperty(key, collection, keyValuePair, [prefer], [select]) ⇒ <code>Promise</code>
Sends an asynchronous request to update a single value in the record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> | A String representing the GUID value or Alternate Key for the record to update. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| keyValuePair | <code>Object</code> | keyValuePair object with a logical name of the field as a key and a value to update with. Example: {subject: "Update Record"} |
| [prefer] | <code>string</code> \| <code>Array</code> | If set to "return=representation" the function will return an updated object |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |

<a name="DynamicsWebApi+deleteRequest"></a>

### dynamicsWebApi.deleteRequest(request) ⇒ <code>Promise</code>
Sends an asynchronous request to delete a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |

<a name="DynamicsWebApi+deleteRecord"></a>

### dynamicsWebApi.deleteRecord(key, collection, [propertyName]) ⇒ <code>Promise</code>
Sends an asynchronous request to delete a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> | A String representing the GUID value or Alternate Key for the record to delete. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| [propertyName] | <code>string</code> | The name of the property which needs to be emptied. Instead of removing a whole record only the specified property will be cleared. |

<a name="DynamicsWebApi+upsertRequest"></a>

### dynamicsWebApi.upsertRequest(request) ⇒ <code>Promise</code>
Sends an asynchronous request to upsert a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |

<a name="DynamicsWebApi+upsert"></a>

### dynamicsWebApi.upsert(key, collection, object, [prefer], [select]) ⇒ <code>Promise</code>
Sends an asynchronous request to upsert a record.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| key | <code>string</code> | A String representing the GUID value or Alternate Key for the record to upsert. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| object | <code>Object</code> | A JavaScript object valid for update operations. |
| [prefer] | <code>string</code> \| <code>Array</code> | If set to "return=representation" the function will return an updated object |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |

<a name="DynamicsWebApi+retrieveAllRequest"></a>

### dynamicsWebApi.retrieveAllRequest(request) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve all records.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| request | [<code>DWARequest</code>](#DWARequest) | An object that represents all possible options for a current request. |

<a name="DynamicsWebApi+count"></a>

### dynamicsWebApi.count(collection, [filter]) ⇒ <code>Promise</code>
Sends an asynchronous request to count records. IMPORTANT! The count value does not represent the total number of entities in the system. It is limited by the maximum number of entities that can be returned. Returns: Number

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which entities will be returned. |

<a name="DynamicsWebApi+countAll"></a>

### dynamicsWebApi.countAll(collection, [filter], [select]) ⇒ <code>Promise</code>
Sends an asynchronous request to count records. Returns: Number

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which entities will be returned. |
| [select] | <code>Array</code> | An Array representing the $select Query Option to control which attributes will be returned. |

<a name="DynamicsWebApi+retrieveMultiple"></a>

### dynamicsWebApi.retrieveMultiple(collection, [select], [filter], [nextPageLink]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve records.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which entities will be returned. |
| [nextPageLink] | <code>string</code> | Use the value of the @odata.nextLink property with a new GET request to return the next page of data. Pass null to retrieveMultipleOptions. |

<a name="DynamicsWebApi+retrieveAll"></a>

### dynamicsWebApi.retrieveAll(collection, [select], [filter]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve all records.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which entities will be returned. |

<a name="DynamicsWebApi+associate"></a>

### dynamicsWebApi.associate(collection, primaryKey, relationshipName, relatedCollection, relatedKey, [impersonateUserId]) ⇒ <code>Promise</code>
Associate for a collection-valued navigation property. (1:N or N:N)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| primaryKey | <code>string</code> | Primary entity record id. |
| relationshipName | <code>string</code> | Relationship name. |
| relatedCollection | <code>string</code> | Related name of the Entity Collection or Entity Logical name. |
| relatedKey | <code>string</code> | Related entity record id. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+disassociate"></a>

### dynamicsWebApi.disassociate(collection, primaryKey, relationshipName, relatedKey, [impersonateUserId]) ⇒ <code>Promise</code>
Disassociate for a collection-valued navigation property.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| primaryKey | <code>string</code> | Primary entity record id. |
| relationshipName | <code>string</code> | Relationship name. |
| relatedKey | <code>string</code> | Related entity record id. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+associateSingleValued"></a>

### dynamicsWebApi.associateSingleValued(collection, key, singleValuedNavigationPropertyName, relatedCollection, relatedKey, [impersonateUserId]) ⇒ <code>Promise</code>
Associate for a single-valued navigation property. (1:N)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| key | <code>string</code> | Entity record Id that contains an attribute. |
| singleValuedNavigationPropertyName | <code>string</code> | Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| relatedCollection | <code>string</code> | Related collection name that the lookup (attribute) points to. |
| relatedKey | <code>string</code> | Related entity record id that needs to be associated. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+disassociateSingleValued"></a>

### dynamicsWebApi.disassociateSingleValued(collection, key, singleValuedNavigationPropertyName, [impersonateUserId]) ⇒ <code>Promise</code>
Removes a reference to an entity for a single-valued navigation property. (1:N)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| key | <code>string</code> | Entity record Id that contains an attribute. |
| singleValuedNavigationPropertyName | <code>string</code> | Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeUnboundFunction"></a>

### dynamicsWebApi.executeUnboundFunction(functionName, [parameters], [impersonateUserId]) ⇒ <code>Promise</code>
Executes an unbound function (not bound to a particular entity record)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| functionName | <code>string</code> | The name of the function. |
| [parameters] | <code>Object</code> | Function's input parameters. Example: { param1: "test", param2: 3 }. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeBoundFunction"></a>

### dynamicsWebApi.executeBoundFunction(id, collection, functionName, [parameters], [impersonateUserId]) ⇒ <code>Promise</code>
Executes a bound function

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> | A String representing the GUID value for the record. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| functionName | <code>string</code> | The name of the function. |
| [parameters] | <code>Object</code> | Function's input parameters. Example: { param1: "test", param2: 3 }. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeUnboundAction"></a>

### dynamicsWebApi.executeUnboundAction(actionName, [requestObject], [impersonateUserId]) ⇒ <code>Promise</code>
Executes an unbound Web API action (not bound to a particular entity record)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| actionName | <code>string</code> | The name of the Web API action. |
| [requestObject] | <code>Object</code> | Action request body object. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+executeBoundAction"></a>

### dynamicsWebApi.executeBoundAction(id, collection, actionName, [requestObject], [impersonateUserId]) ⇒ <code>Promise</code> \| <code>function</code>
Executes a bound Web API action (bound to a particular entity record)

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> \| <code>function</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> | A String representing the GUID value for the record. |
| collection | <code>string</code> | The name of the Entity Collection or Entity Logical name. |
| actionName | <code>string</code> | The name of the Web API action. |
| [requestObject] | <code>Object</code> | Action request body object. |
| [impersonateUserId] | <code>string</code> | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

<a name="DynamicsWebApi+createEntity"></a>

### dynamicsWebApi.createEntity(entityDefinition) ⇒ <code>Promise</code>
Sends an asynchronous request to create an entity definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| entityDefinition | <code>string</code> | Entity Definition. |

<a name="DynamicsWebApi+updateEntity"></a>

### dynamicsWebApi.updateEntity(entityDefinition, [mergeLabels]) ⇒ <code>Promise</code>
Sends an asynchronous request to update an entity definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| entityDefinition | <code>string</code> | Entity Definition. |
| [mergeLabels] | <code>boolean</code> | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

<a name="DynamicsWebApi+retrieveEntity"></a>

### dynamicsWebApi.retrieveEntity(entityKey, [select], [expand]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve a specific entity definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| entityKey | <code>string</code> | The Entity MetadataId or Alternate Key (such as LogicalName). |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [expand] | <code>string</code> \| <code>Array</code> | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

<a name="DynamicsWebApi+retrieveEntities"></a>

### dynamicsWebApi.retrieveEntities([select], [filter]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve entity definitions.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which entity definitions will be returned. |

<a name="DynamicsWebApi+createAttribute"></a>

### dynamicsWebApi.createAttribute(entityKey, attributeDefinition) ⇒ <code>Promise</code>
Sends an asynchronous request to create an attribute.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| entityKey | <code>string</code> | The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeDefinition | <code>Object</code> | Object that describes the attribute. |

<a name="DynamicsWebApi+updateAttribute"></a>

### dynamicsWebApi.updateAttribute(entityKey, attributeDefinition, [attributeType], [mergeLabels]) ⇒ <code>Promise</code>
Sends an asynchronous request to update an attribute.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| entityKey | <code>string</code> | The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeDefinition | <code>Object</code> | Object that describes the attribute. |
| [attributeType] | <code>string</code> | Use this parameter to cast the Attribute to a specific type. |
| [mergeLabels] | <code>boolean</code> | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

<a name="DynamicsWebApi+retrieveAttributes"></a>

### dynamicsWebApi.retrieveAttributes(entityKey, [attributeType], [select], [filter], [expand]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve attribute metadata for a specified entity definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| entityKey | <code>string</code> | The Entity MetadataId or Alternate Key (such as LogicalName). |
| [attributeType] | <code>string</code> | Use this parameter to cast the Attributes to a specific type. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which attribute definitions will be returned. |
| [expand] | <code>string</code> \| <code>Array</code> | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

<a name="DynamicsWebApi+retrieveAttribute"></a>

### dynamicsWebApi.retrieveAttribute(entityKey, attributeKey, [attributeType], [select], [expand]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve a specific attribute metadata for a specified entity definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| entityKey | <code>string</code> | The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeKey | <code>string</code> | The Attribute Metadata id. |
| [attributeType] | <code>string</code> | Use this parameter to cast the Attribute to a specific type. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [expand] | <code>string</code> \| <code>Array</code> | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

<a name="DynamicsWebApi+createRelationship"></a>

### dynamicsWebApi.createRelationship(relationshipDefinition) ⇒ <code>Promise</code>
Sends an asynchronous request to create a relationship definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| relationshipDefinition | <code>string</code> | Relationship Definition. |

<a name="DynamicsWebApi+updateRelationship"></a>

### dynamicsWebApi.updateRelationship(relationshipDefinition, [relationshipType], [mergeLabels]) ⇒ <code>Promise</code>
Sends an asynchronous request to update a relationship definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| relationshipDefinition | <code>string</code> | Relationship Definition. |
| [relationshipType] | <code>string</code> | Use this parameter to cast the Relationship to a specific type. |
| [mergeLabels] | <code>boolean</code> | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

<a name="DynamicsWebApi+deleteRelationship"></a>

### dynamicsWebApi.deleteRelationship(metadataId) ⇒ <code>Promise</code>
Sends an asynchronous request to delete a relationship definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| metadataId | <code>string</code> | A String representing the GUID value. |

<a name="DynamicsWebApi+retrieveRelationships"></a>

### dynamicsWebApi.retrieveRelationships([relationshipType], [select], [filter]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve relationship definitions.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| [relationshipType] | <code>string</code> | Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |
| [filter] | <code>string</code> | Use the $filter system query option to set criteria for which relationships will be returned. |

<a name="DynamicsWebApi+retrieveRelationship"></a>

### dynamicsWebApi.retrieveRelationship(metadataId, [relationshipType], [select]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve a specific relationship definition.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| metadataId | <code>string</code> | String representing the Metadata Id GUID. |
| [relationshipType] | <code>string</code> | Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned. |

<a name="DynamicsWebApi+createGlobalOptionSet"></a>

### dynamicsWebApi.createGlobalOptionSet(globalOptionSetDefinition) ⇒ <code>Promise</code>
Sends an asynchronous request to create a Global Option Set definition

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| globalOptionSetDefinition | <code>string</code> | Global Option Set Definition. |

<a name="DynamicsWebApi+updateGlobalOptionSet"></a>

### dynamicsWebApi.updateGlobalOptionSet(globalOptionSetDefinition, [mergeLabels]) ⇒ <code>Promise</code>
Sends an asynchronous request to update a Global Option Set.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| globalOptionSetDefinition | <code>string</code> | Global Option Set Definition. |
| [mergeLabels] | <code>boolean</code> | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

<a name="DynamicsWebApi+deleteGlobalOptionSet"></a>

### dynamicsWebApi.deleteGlobalOptionSet(globalOptionSetKey) ⇒ <code>Promise</code>
Sends an asynchronous request to delete a Global Option Set.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| globalOptionSetKey | <code>string</code> | A String representing the GUID value or Alternate Key (such as Name). |

<a name="DynamicsWebApi+retrieveGlobalOptionSet"></a>

### dynamicsWebApi.retrieveGlobalOptionSet(globalOptionSetKey, [castType], [select]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve Global Option Set definitions.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| globalOptionSetKey | <code>string</code> | The Global Option Set MetadataID or Alternate Key (such as Name). |
| [castType] | <code>string</code> | Use this parameter to cast a Global Option Set to a specific type. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned |

<a name="DynamicsWebApi+retrieveGlobalOptionSets"></a>

### dynamicsWebApi.retrieveGlobalOptionSets([castType], [select]) ⇒ <code>Promise</code>
Sends an asynchronous request to retrieve Global Option Set definitions.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  

| Param | Type | Description |
| --- | --- | --- |
| [castType] | <code>string</code> | Use this parameter to cast a Global Option Set to a specific type. |
| [select] | <code>Array</code> | Use the $select system query option to limit the properties returned |

<a name="DynamicsWebApi+startBatch"></a>

### dynamicsWebApi.startBatch()
Starts a batch request.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
<a name="DynamicsWebApi+executeBatch"></a>

### dynamicsWebApi.executeBatch() ⇒ <code>Promise</code>
Executes a batch request. Please call DynamicsWebApi.startBatch() first to start a batch request.

**Kind**: instance method of [<code>DynamicsWebApi</code>](#DynamicsWebApi)  
**Returns**: <code>Promise</code> - D365 Web Api result  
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
| mergeLabels | <code>boolean</code> | If set to 'true', DynamicsWebApi adds a request header 'MSCRM.MergeLabels: true'. Default value is 'false'. |
| isBatch | <code>boolean</code> | If set to 'true', DynamicsWebApi treats a request as a part of a batch request. Call ExecuteBatch to execute all requests in a batch. Default value is 'false'. |

