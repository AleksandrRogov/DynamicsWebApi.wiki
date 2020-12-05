---
id: api-classes-dynamicswebapi
title: DynamicsWebApi
sidebar_label: DynamicsWebApi
---

[dynamics-web-api](api-readme) > [DynamicsWebApi](api-classes-dynamicswebapi)

## Class

## Hierarchy

**DynamicsWebApi**

### Interfaces

* [AllResponse](api-interfaces-dynamicswebapi.allresponse)
* [CRUDRequest](api-interfaces-dynamicswebapi.crudrequest)
* [Config](api-interfaces-dynamicswebapi.config)
* [CreateRequest](api-interfaces-dynamicswebapi.createrequest)
* [DeleteRequest](api-interfaces-dynamicswebapi.deleterequest)
* [DownloadRequest](api-interfaces-dynamicswebapi.downloadrequest)
* [DownloadResponse](api-interfaces-dynamicswebapi.downloadresponse)
* [Expand](api-interfaces-dynamicswebapi.expand)
* [FetchXmlResponse](api-interfaces-dynamicswebapi.fetchxmlresponse)
* [MultipleResponse](api-interfaces-dynamicswebapi.multipleresponse)
* [OnTokenAcquiredCallback](api-interfaces-dynamicswebapi.ontokenacquiredcallback)
* [Request](api-interfaces-dynamicswebapi.request)
* [RequestBase](api-interfaces-dynamicswebapi.requestbase)
* [RequestError](api-interfaces-dynamicswebapi.requesterror)
* [RetrieveMultipleRequest](api-interfaces-dynamicswebapi.retrievemultiplerequest)
* [RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)
* [RetrieveRequest](api-interfaces-dynamicswebapi.retrieverequest)
* [UpdateRequest](api-interfaces-dynamicswebapi.updaterequest)
* [UpdateRequestBase](api-interfaces-dynamicswebapi.updaterequestbase)
* [UploadRequest](api-interfaces-dynamicswebapi.uploadrequest)
* [UpsertRequest](api-interfaces-dynamicswebapi.upsertrequest)
* [Utility](api-interfaces-dynamicswebapi.utility)

### Constructors

* [constructor](api-classes-dynamicswebapi#constructor)

### Properties

* [utility](api-classes-dynamicswebapi#utility-1)

### Methods

* [associate](api-classes-dynamicswebapi#associate)
* [associateSingleValued](api-classes-dynamicswebapi#associatesinglevalued)
* [count](api-classes-dynamicswebapi#count)
* [countAll](api-classes-dynamicswebapi#countall)
* [create](api-classes-dynamicswebapi#create)
* [createAttribute](api-classes-dynamicswebapi#createattribute)
* [createEntity](api-classes-dynamicswebapi#createentity)
* [createGlobalOptionSet](api-classes-dynamicswebapi#createglobaloptionset)
* [createRelationship](api-classes-dynamicswebapi#createrelationship)
* [createRequest](api-classes-dynamicswebapi#createrequest-1)
* [deleteGlobalOptionSet](api-classes-dynamicswebapi#deleteglobaloptionset)
* [deleteRecord](api-classes-dynamicswebapi#deleterecord)
* [deleteRelationship](api-classes-dynamicswebapi#deleterelationship)
* [deleteRequest](api-classes-dynamicswebapi#deleterequest-1)
* [disassociate](api-classes-dynamicswebapi#disassociate)
* [disassociateSingleValued](api-classes-dynamicswebapi#disassociatesinglevalued)
* [downloadFile](api-classes-dynamicswebapi#downloadfile)
* [executeBatch](api-classes-dynamicswebapi#executebatch)
* [executeBoundAction](api-classes-dynamicswebapi#executeboundaction)
* [executeBoundFunction](api-classes-dynamicswebapi#executeboundfunction)
* [executeFetchXml](api-classes-dynamicswebapi#executefetchxml)
* [executeFetchXmlAll](api-classes-dynamicswebapi#executefetchxmlall)
* [executeUnboundAction](api-classes-dynamicswebapi#executeunboundaction)
* [executeUnboundFunction](api-classes-dynamicswebapi#executeunboundfunction)
* [fetch](api-classes-dynamicswebapi#fetch)
* [fetchAll](api-classes-dynamicswebapi#fetchall)
* [initializeInstance](api-classes-dynamicswebapi#initializeinstance)
* [retrieve](api-classes-dynamicswebapi#retrieve)
* [retrieveAll](api-classes-dynamicswebapi#retrieveall)
* [retrieveAllRequest](api-classes-dynamicswebapi#retrieveallrequest)
* [retrieveAttribute](api-classes-dynamicswebapi#retrieveattribute)
* [retrieveAttributes](api-classes-dynamicswebapi#retrieveattributes)
* [retrieveEntities](api-classes-dynamicswebapi#retrieveentities)
* [retrieveEntity](api-classes-dynamicswebapi#retrieveentity)
* [retrieveGlobalOptionSet](api-classes-dynamicswebapi#retrieveglobaloptionset)
* [retrieveGlobalOptionSets](api-classes-dynamicswebapi#retrieveglobaloptionsets)
* [retrieveMultiple](api-classes-dynamicswebapi#retrievemultiple)
* [retrieveMultipleRequest](api-classes-dynamicswebapi#retrievemultiplerequest-1)
* [retrieveRelationship](api-classes-dynamicswebapi#retrieverelationship)
* [retrieveRelationships](api-classes-dynamicswebapi#retrieverelationships)
* [retrieveRequest](api-classes-dynamicswebapi#retrieverequest-1)
* [setConfig](api-classes-dynamicswebapi#setconfig)
* [startBatch](api-classes-dynamicswebapi#startbatch)
* [update](api-classes-dynamicswebapi#update)
* [updateAttribute](api-classes-dynamicswebapi#updateattribute)
* [updateEntity](api-classes-dynamicswebapi#updateentity)
* [updateGlobalOptionSet](api-classes-dynamicswebapi#updateglobaloptionset)
* [updateRelationship](api-classes-dynamicswebapi#updaterelationship)
* [updateRequest](api-classes-dynamicswebapi#updaterequest-1)
* [updateSingleProperty](api-classes-dynamicswebapi#updatesingleproperty)
* [uploadFile](api-classes-dynamicswebapi#uploadfile)
* [upsert](api-classes-dynamicswebapi#upsert)
* [upsertRequest](api-classes-dynamicswebapi#upsertrequest-1)

---

## Constructors

<a id="constructor"></a>

###  constructor

⊕ **new DynamicsWebApi**(config?: *[Config](api-interfaces-dynamicswebapi.config)*): [DynamicsWebApi](api-classes-dynamicswebapi)

DynamicsWebApi constructor

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` config | [Config](api-interfaces-dynamicswebapi.config) |  DynamicsWebApi configuration |

**Returns:** [DynamicsWebApi](api-classes-dynamicswebapi)

___

## Properties

<a id="utility-1"></a>

###  utility

**● utility**: *[Utility](api-interfaces-dynamicswebapi.utility)*

___

## Methods

<a id="associate"></a>

###  associate

▸ **associate**(collection: *`string`*, primaryKey: *`string`*, relationshipName: *`string`*, relatedCollection: *`string`*, relatedKey: *`string`*, impersonateUserId?: *`string`*): `Promise`<`any`>

Associate for a collection-valued navigation property. (1:N or N:N)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  Primary Entity Collection name or Entity Name. |
| primaryKey | `string` |  Primary entity record id. |
| relationshipName | `string` |  Relationship name. |
| relatedCollection | `string` |  Related Entity Collection name or Entity Name. |
| relatedKey | `string` |  Related entity record id. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<`any`>

___
<a id="associatesinglevalued"></a>

###  associateSingleValued

▸ **associateSingleValued**(collection: *`string`*, key: *`string`*, singleValuedNavigationPropertyName: *`string`*, relatedCollection: *`string`*, relatedKey: *`string`*, impersonateUserId?: *`string`*): `Promise`<`any`>

Associate for a single-valued navigation property. (1:N)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| key | `string` |  Entity record Id that contains an attribute. |
| singleValuedNavigationPropertyName | `string` |  Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| relatedCollection | `string` |  Related collection name that the lookup (attribute) points to. |
| relatedKey | `string` |  Related entity record id that needs to be associated. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<`any`>

___
<a id="count"></a>

###  count

▸ **count**(collection: *`string`*, filter?: *`string`*): `Promise`<`number`>

Sends an asynchronous request to count records. IMPORTANT! The count value does not represent the total number of entities in the system. It is limited by the maximum number of entities that can be returned. Returns: Number

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |

**Returns:** `Promise`<`number`>

___
<a id="countall"></a>

###  countAll

▸ **countAll**(collection: *`string`*, filter?: *`string`*, select?: *`string`[]*): `Promise`<`number`>

Sends an asynchronous request to count records. Returns: Number

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `Promise`<`number`>

___
<a id="create"></a>

###  create

▸ **create**<`T`>(object: *`Object`*, collection: *`string`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `Promise`<`T`>

Sends an asynchronous request to create a new record.

*__example__*: var lead = { subject: "Test WebAPI", firstname: "Test", lastname: "WebAPI", jobtitle: "Title" };

dynamicsWebApi.create(lead, "leads").then(function (id) { }.catch(function (error) { });

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| object | `Object` |  A JavaScript object valid for create operations. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` prefer | `string` \| `string`[] |  Sets a Prefer header value. For example: \['retrun=representation', 'odata.include-annotations="\*"'\]. |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `Promise`<`T`>

___
<a id="createattribute"></a>

###  createAttribute

▸ **createAttribute**<`T`>(entityKey: *`string`*, attributeDefinition: *`Object`*): `Promise`<`T`>

Sends an asynchronous request to create an attribute.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeDefinition | `Object` |  Object that describes the attribute. |

**Returns:** `Promise`<`T`>

___
<a id="createentity"></a>

###  createEntity

▸ **createEntity**<`T`>(entityDefinition: *`Object`*): `Promise`<`T`>

Sends an asynchronous request to create an entity definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityDefinition | `Object` |  Entity Definition. |

**Returns:** `Promise`<`T`>

___
<a id="createglobaloptionset"></a>

###  createGlobalOptionSet

▸ **createGlobalOptionSet**<`T`>(globalOptionSetDefinition: *`Object`*): `Promise`<`T`>

Sends an asynchronous request to create a Global Option Set definition

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetDefinition | `Object` |  Global Option Set Definition. |

**Returns:** `Promise`<`T`>

___
<a id="createrelationship"></a>

###  createRelationship

▸ **createRelationship**<`T`>(relationshipDefinition: *`Object`*): `Promise`<`T`>

Sends an asynchronous request to create a relationship definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| relationshipDefinition | `Object` |  Relationship Definition. |

**Returns:** `Promise`<`T`>

___
<a id="createrequest-1"></a>

###  createRequest

▸ **createRequest**<`T`>(request: *[CreateRequest](api-interfaces-dynamicswebapi.createrequest)*): `Promise`<`T`>

Sends an asynchronous request to create a new record.

*__example__*: var lead = { subject: "Test WebAPI", firstname: "Test", lastname: "WebAPI", jobtitle: "Title" };

var request = { entity: lead, collection: "leads", returnRepresentation: true }

dynamicsWebApi.createRequest(request).then(function (response) { }.catch(function (error) { });

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [CreateRequest](api-interfaces-dynamicswebapi.createrequest) |  An object that represents all possible options for a current request. |

**Returns:** `Promise`<`T`>

___
<a id="deleteglobaloptionset"></a>

###  deleteGlobalOptionSet

▸ **deleteGlobalOptionSet**(globalOptionSetKey: *`string`*): `Promise`<`any`>

Sends an asynchronous request to delete a Global Option Set.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetKey | `string` |  A String representing the GUID value or Alternate Key (such as Name). |

**Returns:** `Promise`<`any`>

___
<a id="deleterecord"></a>

###  deleteRecord

▸ **deleteRecord**(key: *`string`*, collection: *`string`*, propertyName?: *`string`*): `Promise`<`any`>

Sends an asynchronous request to delete a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to delete. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` propertyName | `string` |  The name of the property which needs to be emptied. Instead of removing a whole record only the specified property will be cleared. |

**Returns:** `Promise`<`any`>

___
<a id="deleterelationship"></a>

###  deleteRelationship

▸ **deleteRelationship**(metadataId: *`string`*): `Promise`<`any`>

Sends an asynchronous request to delete a relationship definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| metadataId | `string` |  A String representing the GUID value. |

**Returns:** `Promise`<`any`>

___
<a id="deleterequest-1"></a>

###  deleteRequest

▸ **deleteRequest**(request: *[DeleteRequest](api-interfaces-dynamicswebapi.deleterequest)*): `Promise`<`any`>

Sends an asynchronous request to delete a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [DeleteRequest](api-interfaces-dynamicswebapi.deleterequest) |  An object that represents all possible options for a current request. |

**Returns:** `Promise`<`any`>

___
<a id="disassociate"></a>

###  disassociate

▸ **disassociate**(collection: *`string`*, primaryKey: *`string`*, relationshipName: *`string`*, relatedKey: *`string`*, impersonateUserId?: *`string`*): `Promise`<`any`>

Disassociate for a collection-valued navigation property.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  Primary Entity Collection name or Entity Name. |
| primaryKey | `string` |  Primary entity record id. |
| relationshipName | `string` |  Relationship name. |
| relatedKey | `string` |  Related entity record id. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<`any`>

___
<a id="disassociatesinglevalued"></a>

###  disassociateSingleValued

▸ **disassociateSingleValued**(collection: *`string`*, key: *`string`*, singleValuedNavigationPropertyName: *`string`*, impersonateUserId?: *`string`*): `Promise`<`any`>

Removes a reference to an entity for a single-valued navigation property. (1:N)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| key | `string` |  Entity record Id that contains an attribute. |
| singleValuedNavigationPropertyName | `string` |  Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<`any`>

___
<a id="downloadfile"></a>

###  downloadFile

▸ **downloadFile**(request: *[DownloadRequest](api-interfaces-dynamicswebapi.downloadrequest)*): `Promise`<[DownloadResponse](api-interfaces-dynamicswebapi.downloadresponse)>

Downloads a file from a file attribute

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [DownloadRequest](api-interfaces-dynamicswebapi.downloadrequest) |  An object that represents all possible options for a current request. |

**Returns:** `Promise`<[DownloadResponse](api-interfaces-dynamicswebapi.downloadresponse)>

___
<a id="executebatch"></a>

###  executeBatch

▸ **executeBatch**(request?: *[RequestBase](api-interfaces-dynamicswebapi.requestbase)*): `Promise`<`any`[]>

Executes a batch request. Please call DynamicsWebApi.startBatch() first to start a batch request.

**Parameters:**

| Name | Type |
| ------ | ------ |
| `Optional` request | [RequestBase](api-interfaces-dynamicswebapi.requestbase) |

**Returns:** `Promise`<`any`[]>

___
<a id="executeboundaction"></a>

###  executeBoundAction

▸ **executeBoundAction**<`T`>(id: *`string`*, collection: *`string`*, actionName: *`string`*, requestObject?: *`Object`*, impersonateUserId?: *`string`*): `Promise`<`T`>

Executes a bound Web API action (bound to a particular entity record)

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| id | `string` |  A String representing the GUID value for the record (pass "null" for an optional parameter) |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| actionName | `string` |  The name of the Web API action. |
| `Optional` requestObject | `Object` |  Action request body object. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<`T`>

___
<a id="executeboundfunction"></a>

###  executeBoundFunction

▸ **executeBoundFunction**<`T`>(id: *`string`*, collection: *`string`*, functionName: *`string`*, parameters?: *`Object`*, impersonateUserId?: *`string`*): `Promise`<`T`>

Executes a bound function

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| id | `string` |  A String representing the GUID value for the record. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| functionName | `string` |  The name of the function. |
| `Optional` parameters | `Object` |  Function's input parameters. Example: { param1: "test", param2: 3 }. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<`T`>

___
<a id="executefetchxml"></a>

###  executeFetchXml

▸ **executeFetchXml**<`T`>(collection: *`string`*, fetchXml: *`string`*, includeAnnotations?: *`string`*, pageNumber?: *`number`*, pagingCookie?: *`string`*, impersonateUserId?: *`string`*): `Promise`<[FetchXmlResponse](api-interfaces-dynamicswebapi.fetchxmlresponse)<`T`>>

Sends an asynchronous request to count records. Returns: DWA.Types.FetchXmlResponse

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` pageNumber | `number` |  Page number. |
| `Optional` pagingCookie | `string` |  Paging cookie. For retrieving the first page, pagingCookie should be null. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<[FetchXmlResponse](api-interfaces-dynamicswebapi.fetchxmlresponse)<`T`>>

___
<a id="executefetchxmlall"></a>

###  executeFetchXmlAll

▸ **executeFetchXmlAll**<`T`>(collection: *`string`*, fetchXml: *`string`*, includeAnnotations?: *`string`*, impersonateUserId?: *`string`*): `Promise`<[MultipleResponse](api-interfaces-dynamicswebapi.multipleresponse)<`T`>>

Sends an asynchronous request to execute FetchXml to retrieve all records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<[MultipleResponse](api-interfaces-dynamicswebapi.multipleresponse)<`T`>>

___
<a id="executeunboundaction"></a>

###  executeUnboundAction

▸ **executeUnboundAction**<`T`>(actionName: *`string`*, requestObject?: *`Object`*, impersonateUserId?: *`string`*): `Promise`<`T`>

Executes an unbound Web API action (not bound to a particular entity record)

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| actionName | `string` |  The name of the Web API action. |
| `Optional` requestObject | `Object` |  Action request body object. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<`T`>

___
<a id="executeunboundfunction"></a>

###  executeUnboundFunction

▸ **executeUnboundFunction**<`T`>(functionName: *`string`*, parameters?: *`Object`*, impersonateUserId?: *`string`*): `Promise`<`T`>

Executes an unbound function (not bound to a particular entity record)

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| functionName | `string` |  The name of the function. |
| `Optional` parameters | `Object` |  Function's input parameters. Example: { param1: "test", param2: 3 }. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<`T`>

___
<a id="fetch"></a>

###  fetch

▸ **fetch**<`T`>(collection: *`string`*, fetchXml: *`string`*, includeAnnotations?: *`string`*, pageNumber?: *`number`*, pagingCookie?: *`string`*, impersonateUserId?: *`string`*): `Promise`<[FetchXmlResponse](api-interfaces-dynamicswebapi.fetchxmlresponse)<`T`>>

Sends an asynchronous request to count records. Returns: DWA.Types.FetchXmlResponse

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` pageNumber | `number` |  Page number. |
| `Optional` pagingCookie | `string` |  Paging cookie. For retrieving the first page, pagingCookie should be null. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<[FetchXmlResponse](api-interfaces-dynamicswebapi.fetchxmlresponse)<`T`>>

___
<a id="fetchall"></a>

###  fetchAll

▸ **fetchAll**<`T`>(collection: *`string`*, fetchXml: *`string`*, includeAnnotations?: *`string`*, impersonateUserId?: *`string`*): `Promise`<[MultipleResponse](api-interfaces-dynamicswebapi.multipleresponse)<`T`>>

Sends an asynchronous request to execute FetchXml to retrieve all records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `Promise`<[MultipleResponse](api-interfaces-dynamicswebapi.multipleresponse)<`T`>>

___
<a id="initializeinstance"></a>

###  initializeInstance

▸ **initializeInstance**(config?: *[Config](api-interfaces-dynamicswebapi.config)*): [DynamicsWebApi](api-classes-dynamicswebapi)

Creates a new instance of DynamicsWebApi

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` config | [Config](api-interfaces-dynamicswebapi.config) |  configuration object. |

**Returns:** [DynamicsWebApi](api-classes-dynamicswebapi)

___
<a id="retrieve"></a>

###  retrieve

▸ **retrieve**<`T`>(key: *`string`*, collection: *`string`*, select?: *`string`[]*, expand?: *[Expand](api-interfaces-dynamicswebapi.expand)[]*): `Promise`<`T`>

Sends an asynchronous request to retrieve a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to retrieve. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |
| `Optional` expand | [Expand](api-interfaces-dynamicswebapi.expand)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `Promise`<`T`>

___
<a id="retrieveall"></a>

###  retrieveAll

▸ **retrieveAll**<`T`>(collection: *`string`*, select?: *`string`[]*, filter?: *`string`*): `Promise`<[AllResponse](api-interfaces-dynamicswebapi.allresponse)<`T`>>

Sends an asynchronous request to retrieve all records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |

**Returns:** `Promise`<[AllResponse](api-interfaces-dynamicswebapi.allresponse)<`T`>>

___
<a id="retrieveallrequest"></a>

###  retrieveAllRequest

▸ **retrieveAllRequest**<`T`>(request: *[RetrieveMultipleRequest](api-interfaces-dynamicswebapi.retrievemultiplerequest)*): `Promise`<[AllResponse](api-interfaces-dynamicswebapi.allresponse)<`T`>>

Sends an asynchronous request to retrieve all records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [RetrieveMultipleRequest](api-interfaces-dynamicswebapi.retrievemultiplerequest) |  An object that represents all possible options for a current request. |

**Returns:** `Promise`<[AllResponse](api-interfaces-dynamicswebapi.allresponse)<`T`>>

___
<a id="retrieveattribute"></a>

###  retrieveAttribute

▸ **retrieveAttribute**<`T`>(entityKey: *`string`*, attributeKey: *`string`*, attributeType?: *`string`*, select?: *`string`[]*, expand?: *[Expand](api-interfaces-dynamicswebapi.expand)[]*): `Promise`<`T`>

Sends an asynchronous request to retrieve a specific attribute metadata for a specified entity definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeKey | `string` |  The Attribute Metadata id. |
| `Optional` attributeType | `string` |  Use this parameter to cast the Attribute to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` expand | [Expand](api-interfaces-dynamicswebapi.expand)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `Promise`<`T`>

___
<a id="retrieveattributes"></a>

###  retrieveAttributes

▸ **retrieveAttributes**<`T`>(entityKey: *`string`*, attributeType?: *`string`*, select?: *`string`[]*, filter?: *`string`*, expand?: *[Expand](api-interfaces-dynamicswebapi.expand)[]*): `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

Sends an asynchronous request to retrieve attribute metadata for a specified entity definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| `Optional` attributeType | `string` |  Use this parameter to cast the Attributes to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which attribute definitions will be returned. |
| `Optional` expand | [Expand](api-interfaces-dynamicswebapi.expand)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

___
<a id="retrieveentities"></a>

###  retrieveEntities

▸ **retrieveEntities**<`T`>(select?: *`string`[]*, filter?: *`string`*): `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

Sends an asynchronous request to retrieve entity definitions.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entity definitions will be returned. |

**Returns:** `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

___
<a id="retrieveentity"></a>

###  retrieveEntity

▸ **retrieveEntity**<`T`>(entityKey: *`string`*, select?: *`string`[]*, expand?: *[Expand](api-interfaces-dynamicswebapi.expand)[]*): `Promise`<`T`>

Sends an asynchronous request to retrieve a specific entity definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` expand | [Expand](api-interfaces-dynamicswebapi.expand)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `Promise`<`T`>

___
<a id="retrieveglobaloptionset"></a>

###  retrieveGlobalOptionSet

▸ **retrieveGlobalOptionSet**<`T`>(globalOptionSetKey: *`string`*, castType?: *`string`*, select?: *`string`[]*): `Promise`<`T`>

Sends an asynchronous request to retrieve Global Option Set definitions.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetKey | `string` |  The Global Option Set MetadataID or Alternate Key (such as Name). |
| `Optional` castType | `string` |  Use this parameter to cast a Global Option Set to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned |

**Returns:** `Promise`<`T`>

___
<a id="retrieveglobaloptionsets"></a>

###  retrieveGlobalOptionSets

▸ **retrieveGlobalOptionSets**<`T`>(castType?: *`string`*, select?: *`string`[]*): `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

Sends an asynchronous request to retrieve Global Option Set definitions.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` castType | `string` |  Use this parameter to cast a Global Option Set to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned |

**Returns:** `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

___
<a id="retrievemultiple"></a>

###  retrieveMultiple

▸ **retrieveMultiple**<`T`>(collection: *`string`*, select?: *`string`[]*, filter?: *`string`*, oDataLink?: *`string`*): `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

Sends an asynchronous request to retrieve records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |
| `Optional` oDataLink | `string` |  Use this parameter to pass @odata.nextLink or @odata.deltaLink to return a necessary response. Pass null to retrieveMultipleOptions. |

**Returns:** `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

___
<a id="retrievemultiplerequest-1"></a>

###  retrieveMultipleRequest

▸ **retrieveMultipleRequest**<`T`>(request: *[RetrieveMultipleRequest](api-interfaces-dynamicswebapi.retrievemultiplerequest)*, oDataLink?: *`string`*): `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

Sends an asynchronous request to retrieve records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [RetrieveMultipleRequest](api-interfaces-dynamicswebapi.retrievemultiplerequest) |  An object that represents all possible options for a current request. |
| `Optional` oDataLink | `string` |  Use this parameter to pass @odata.nextLink or @odata.deltaLink to return a necessary response. Pass null to retrieveMultipleOptions |

**Returns:** `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

___
<a id="retrieverelationship"></a>

###  retrieveRelationship

▸ **retrieveRelationship**<`T`>(metadataId: *`string`*, relationshipType?: *`string`*, select?: *`string`[]*): `Promise`<`T`>

Sends an asynchronous request to retrieve a specific relationship definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| metadataId | `string` |  String representing the Metadata Id GUID. |
| `Optional` relationshipType | `string` |  Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |

**Returns:** `Promise`<`T`>

___
<a id="retrieverelationships"></a>

###  retrieveRelationships

▸ **retrieveRelationships**<`T`>(relationshipType?: *`string`*, select?: *`string`[]*, filter?: *`string`*): `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

Sends an asynchronous request to retrieve relationship definitions.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` relationshipType | `string` |  Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which relationships will be returned. |

**Returns:** `Promise`<[RetrieveMultipleResponse](api-interfaces-dynamicswebapi.retrievemultipleresponse)<`T`>>

___
<a id="retrieverequest-1"></a>

###  retrieveRequest

▸ **retrieveRequest**<`T`>(request: *[RetrieveRequest](api-interfaces-dynamicswebapi.retrieverequest)*): `Promise`<`T`>

Sends an asynchronous request to retrieve a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [RetrieveRequest](api-interfaces-dynamicswebapi.retrieverequest) |  An object that represents all possible options for a current request. |

**Returns:** `Promise`<`T`>

___
<a id="setconfig"></a>

###  setConfig

▸ **setConfig**(config: *[Config](api-interfaces-dynamicswebapi.config)*): `void`

Sets DynamicsWebApi configuration parameters.

*__example__*: dynamicsWebApi.setConfig({ webApiVersion: '9.1' });

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| config | [Config](api-interfaces-dynamicswebapi.config) |  configuration object |

**Returns:** `void`

___
<a id="startbatch"></a>

###  startBatch

▸ **startBatch**(): `void`

Starts a batch request.

**Returns:** `void`

___
<a id="update"></a>

###  update

▸ **update**<`T`>(key: *`string`*, collection: *`string`*, object: *`Object`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `Promise`<`T`>

Sends an asynchronous request to update a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to update. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| object | `Object` |  A JavaScript object valid for update operations. |
| `Optional` prefer | `string` \| `string`[] |  If set to "return=representation" the function will return an updated object |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `Promise`<`T`>

___
<a id="updateattribute"></a>

###  updateAttribute

▸ **updateAttribute**<`T`>(entityKey: *`string`*, attributeDefinition: *`Object`*, attributeType?: *`string`*, mergeLabels?: *`boolean`*): `Promise`<`T`>

Sends an asynchronous request to update an attribute.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeDefinition | `Object` |  Object that describes the attribute. |
| `Optional` attributeType | `string` |  Use this parameter to cast the Attribute to a specific type. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `Promise`<`T`>

___
<a id="updateentity"></a>

###  updateEntity

▸ **updateEntity**<`T`>(entityDefinition: *`Object`*, mergeLabels?: *`boolean`*): `Promise`<`T`>

Sends an asynchronous request to update an entity definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityDefinition | `Object` |  Entity Definition. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `Promise`<`T`>

___
<a id="updateglobaloptionset"></a>

###  updateGlobalOptionSet

▸ **updateGlobalOptionSet**<`T`>(globalOptionSetDefinition: *`Object`*, mergeLabels?: *`boolean`*): `Promise`<`T`>

Sends an asynchronous request to update a Global Option Set.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetDefinition | `Object` |  Global Option Set Definition. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `Promise`<`T`>

___
<a id="updaterelationship"></a>

###  updateRelationship

▸ **updateRelationship**<`T`>(relationshipDefinition: *`Object`*, relationshipType?: *`string`*, mergeLabels?: *`boolean`*): `Promise`<`T`>

Sends an asynchronous request to update a relationship definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| relationshipDefinition | `Object` |  Relationship Definition. |
| `Optional` relationshipType | `string` |  Use this parameter to cast the Relationship to a specific type. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `Promise`<`T`>

___
<a id="updaterequest-1"></a>

###  updateRequest

▸ **updateRequest**<`T`>(request: *[UpdateRequest](api-interfaces-dynamicswebapi.updaterequest)*): `Promise`<`T`>

Sends an asynchronous request to update a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [UpdateRequest](api-interfaces-dynamicswebapi.updaterequest) |  An object that represents all possible options for a current request. |

**Returns:** `Promise`<`T`>

___
<a id="updatesingleproperty"></a>

###  updateSingleProperty

▸ **updateSingleProperty**<`T`>(key: *`string`*, collection: *`string`*, keyValuePair: *`Object`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `Promise`<`T`>

Sends an asynchronous request to update a single value in the record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to update. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| keyValuePair | `Object` |  keyValuePair object with a logical name of the field as a key and a value to update with. Example: {subject: "Update Record"} |
| `Optional` prefer | `string` \| `string`[] |  If set to "return=representation" the function will return an updated object |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `Promise`<`T`>

___
<a id="uploadfile"></a>

###  uploadFile

▸ **uploadFile**(request: *[UploadRequest](api-interfaces-dynamicswebapi.uploadrequest)*): `Promise`<`void`>

Uploads a file to a file attribute

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [UploadRequest](api-interfaces-dynamicswebapi.uploadrequest) |  An object that represents all possible options for a current request. |

**Returns:** `Promise`<`void`>

___
<a id="upsert"></a>

###  upsert

▸ **upsert**<`T`>(key: *`string`*, collection: *`string`*, object: *`Object`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `Promise`<`T`>

Sends an asynchronous request to upsert a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to upsert. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| object | `Object` |  A JavaScript object valid for update operations. |
| `Optional` prefer | `string` \| `string`[] |  If set to "return=representation" the function will return an updated object |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `Promise`<`T`>

___
<a id="upsertrequest-1"></a>

###  upsertRequest

▸ **upsertRequest**<`T`>(request: *[UpsertRequest](api-interfaces-dynamicswebapi.upsertrequest)*): `Promise`<`T`>

Sends an asynchronous request to upsert a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [UpsertRequest](api-interfaces-dynamicswebapi.upsertrequest) |  An object that represents all possible options for a current request. |

**Returns:** `Promise`<`T`>

___

