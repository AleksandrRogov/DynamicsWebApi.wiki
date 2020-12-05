---
id: api-classes-dynamicswebapi
title: DynamicsWebApi
sidebar_label: DynamicsWebApi
---

[dynamics-web-api](callbacks-api-readme) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi)

## Class

## Hierarchy

**DynamicsWebApi**

### Interfaces

* [AllResponse](callbacks-api-interfaces-dynamicswebapi.allresponse)
* [CRUDRequest](callbacks-api-interfaces-dynamicswebapi.crudrequest)
* [Config](callbacks-api-interfaces-dynamicswebapi.config)
* [CreateRequest](callbacks-api-interfaces-dynamicswebapi.createrequest)
* [DeleteRequest](callbacks-api-interfaces-dynamicswebapi.deleterequest)
* [DownloadRequest](callbacks-api-interfaces-dynamicswebapi.downloadrequest)
* [DownloadResponse](callbacks-api-interfaces-dynamicswebapi.downloadresponse)
* [Expand](callbacks-api-interfaces-dynamicswebapi.expand)
* [FetchXmlResponse](callbacks-api-interfaces-dynamicswebapi.fetchxmlresponse)
* [MultipleResponse](callbacks-api-interfaces-dynamicswebapi.multipleresponse)
* [OnTokenAcquiredCallback](callbacks-api-interfaces-dynamicswebapi.ontokenacquiredcallback)
* [Request](callbacks-api-interfaces-dynamicswebapi.request)
* [RequestBase](callbacks-api-interfaces-dynamicswebapi.requestbase)
* [RequestError](callbacks-api-interfaces-dynamicswebapi.requesterror)
* [RetrieveMultipleRequest](callbacks-api-interfaces-dynamicswebapi.retrievemultiplerequest)
* [RetrieveMultipleResponse](callbacks-api-interfaces-dynamicswebapi.retrievemultipleresponse)
* [RetrieveRequest](callbacks-api-interfaces-dynamicswebapi.retrieverequest)
* [UpdateRequest](callbacks-api-interfaces-dynamicswebapi.updaterequest)
* [UpdateRequestBase](callbacks-api-interfaces-dynamicswebapi.updaterequestbase)
* [UploadRequest](callbacks-api-interfaces-dynamicswebapi.uploadrequest)
* [UpsertRequest](callbacks-api-interfaces-dynamicswebapi.upsertrequest)
* [Utility](callbacks-api-interfaces-dynamicswebapi.utility)

### Constructors

* [constructor](callbacks-api-classes-dynamicswebapi#constructor)

### Properties

* [utility](callbacks-api-classes-dynamicswebapi#utility-1)

### Methods

* [associate](callbacks-api-classes-dynamicswebapi#associate)
* [associateSingleValued](callbacks-api-classes-dynamicswebapi#associatesinglevalued)
* [count](callbacks-api-classes-dynamicswebapi#count)
* [countAll](callbacks-api-classes-dynamicswebapi#countall)
* [create](callbacks-api-classes-dynamicswebapi#create)
* [createAttribute](callbacks-api-classes-dynamicswebapi#createattribute)
* [createEntity](callbacks-api-classes-dynamicswebapi#createentity)
* [createGlobalOptionSet](callbacks-api-classes-dynamicswebapi#createglobaloptionset)
* [createRelationship](callbacks-api-classes-dynamicswebapi#createrelationship)
* [createRequest](callbacks-api-classes-dynamicswebapi#createrequest-1)
* [deleteGlobalOptionSet](callbacks-api-classes-dynamicswebapi#deleteglobaloptionset)
* [deleteRecord](callbacks-api-classes-dynamicswebapi#deleterecord)
* [deleteRelationship](callbacks-api-classes-dynamicswebapi#deleterelationship)
* [deleteRequest](callbacks-api-classes-dynamicswebapi#deleterequest-1)
* [disassociate](callbacks-api-classes-dynamicswebapi#disassociate)
* [disassociateSingleValued](callbacks-api-classes-dynamicswebapi#disassociatesinglevalued)
* [downloadFile](callbacks-api-classes-dynamicswebapi#downloadfile)
* [executeBatch](callbacks-api-classes-dynamicswebapi#executebatch)
* [executeBoundAction](callbacks-api-classes-dynamicswebapi#executeboundaction)
* [executeBoundFunction](callbacks-api-classes-dynamicswebapi#executeboundfunction)
* [executeFetchXml](callbacks-api-classes-dynamicswebapi#executefetchxml)
* [executeFetchXmlAll](callbacks-api-classes-dynamicswebapi#executefetchxmlall)
* [executeUnboundAction](callbacks-api-classes-dynamicswebapi#executeunboundaction)
* [executeUnboundFunction](callbacks-api-classes-dynamicswebapi#executeunboundfunction)
* [fetch](callbacks-api-classes-dynamicswebapi#fetch)
* [fetchAll](callbacks-api-classes-dynamicswebapi#fetchall)
* [initializeInstance](callbacks-api-classes-dynamicswebapi#initializeinstance)
* [retrieve](callbacks-api-classes-dynamicswebapi#retrieve)
* [retrieveAll](callbacks-api-classes-dynamicswebapi#retrieveall)
* [retrieveAllRequest](callbacks-api-classes-dynamicswebapi#retrieveallrequest)
* [retrieveAttribute](callbacks-api-classes-dynamicswebapi#retrieveattribute)
* [retrieveAttributes](callbacks-api-classes-dynamicswebapi#retrieveattributes)
* [retrieveEntities](callbacks-api-classes-dynamicswebapi#retrieveentities)
* [retrieveEntity](callbacks-api-classes-dynamicswebapi#retrieveentity)
* [retrieveGlobalOptionSet](callbacks-api-classes-dynamicswebapi#retrieveglobaloptionset)
* [retrieveGlobalOptionSets](callbacks-api-classes-dynamicswebapi#retrieveglobaloptionsets)
* [retrieveMultiple](callbacks-api-classes-dynamicswebapi#retrievemultiple)
* [retrieveMultipleRequest](callbacks-api-classes-dynamicswebapi#retrievemultiplerequest-1)
* [retrieveRelationship](callbacks-api-classes-dynamicswebapi#retrieverelationship)
* [retrieveRelationships](callbacks-api-classes-dynamicswebapi#retrieverelationships)
* [retrieveRequest](callbacks-api-classes-dynamicswebapi#retrieverequest-1)
* [setConfig](callbacks-api-classes-dynamicswebapi#setconfig)
* [startBatch](callbacks-api-classes-dynamicswebapi#startbatch)
* [update](callbacks-api-classes-dynamicswebapi#update)
* [updateAttribute](callbacks-api-classes-dynamicswebapi#updateattribute)
* [updateEntity](callbacks-api-classes-dynamicswebapi#updateentity)
* [updateGlobalOptionSet](callbacks-api-classes-dynamicswebapi#updateglobaloptionset)
* [updateRelationship](callbacks-api-classes-dynamicswebapi#updaterelationship)
* [updateRequest](callbacks-api-classes-dynamicswebapi#updaterequest-1)
* [updateSingleProperty](callbacks-api-classes-dynamicswebapi#updatesingleproperty)
* [uploadFile](callbacks-api-classes-dynamicswebapi#uploadfile)
* [upsert](callbacks-api-classes-dynamicswebapi#upsert)
* [upsertRequest](callbacks-api-classes-dynamicswebapi#upsertrequest-1)

---

## Constructors

<a id="constructor"></a>

###  constructor

⊕ **new DynamicsWebApi**(config?: *[Config](callbacks-api-interfaces-dynamicswebapi.config)*): [DynamicsWebApi](callbacks-api-classes-dynamicswebapi)

DynamicsWebApi constructor

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` config | [Config](callbacks-api-interfaces-dynamicswebapi.config) |  DynamicsWebApi configuration |

**Returns:** [DynamicsWebApi](callbacks-api-classes-dynamicswebapi)

___

## Properties

<a id="utility-1"></a>

###  utility

**● utility**: *[Utility](callbacks-api-interfaces-dynamicswebapi.utility)*

___

## Methods

<a id="associate"></a>

###  associate

▸ **associate**(collection: *`string`*, primaryKey: *`string`*, relationshipName: *`string`*, relatedCollection: *`string`*, relatedKey: *`string`*, successCallback?: *`Function`*, errorCallback?: *`function`*, impersonateUserId?: *`string`*): `void`

Associate for a collection-valued navigation property. (1:N or N:N)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  Primary Entity Collection name or Entity Name. |
| primaryKey | `string` |  Primary entity record id. |
| relationshipName | `string` |  Relationship name. |
| relatedCollection | `string` |  Related Entity Collection name or Entity Name. |
| relatedKey | `string` |  Related entity record id. |
| `Optional` successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="associatesinglevalued"></a>

###  associateSingleValued

▸ **associateSingleValued**(collection: *`string`*, key: *`string`*, singleValuedNavigationPropertyName: *`string`*, relatedCollection: *`string`*, relatedKey: *`string`*, successCallback?: *`Function`*, errorCallback?: *`function`*, impersonateUserId?: *`string`*): `void`

Associate for a single-valued navigation property. (1:N)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| key | `string` |  Entity record Id that contains an attribute. |
| singleValuedNavigationPropertyName | `string` |  Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| relatedCollection | `string` |  Related collection name that the lookup (attribute) points to. |
| relatedKey | `string` |  Related entity record id that needs to be associated. |
| `Optional` successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="count"></a>

###  count

▸ **count**(collection: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, filter?: *`string`*): `void`

Sends an asynchronous request to count records. IMPORTANT! The count value does not represent the total number of entities in the system. It is limited by the maximum number of entities that can be returned. Returns: Number

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |

**Returns:** `void`

___
<a id="countall"></a>

###  countAll

▸ **countAll**(collection: *`string`*, successCallback: *`function`*, errorCallback?: *`function`*, filter?: *`string`*, select?: *`string`[]*): `void`

Sends an asynchronous request to count records. Returns: Number

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `void`

___
<a id="create"></a>

###  create

▸ **create**<`T`>(object: *`Object`*, collection: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `void`

Sends an asynchronous request to create a new record.

*__example__*: var lead = { subject: "Test WebAPI", firstname: "Test", lastname: "WebAPI", jobtitle: "Title" };

dynamicsWebApi.create(lead, "leads", function (id) { }, function (error) { });

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| object | `Object` |  A JavaScript object valid for create operations. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` prefer | `string` \| `string`[] |  Sets a Prefer header value. For example: \['retrun=representation', 'odata.include-annotations="\*"'\]. |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `void`

___
<a id="createattribute"></a>

###  createAttribute

▸ **createAttribute**<`T`>(entityKey: *`string`*, attributeDefinition: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to create an attribute.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeDefinition | `Object` |  Object that describes the attribute. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="createentity"></a>

###  createEntity

▸ **createEntity**<`T`>(entityDefinition: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to create an entity definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityDefinition | `Object` |  Entity Definition. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="createglobaloptionset"></a>

###  createGlobalOptionSet

▸ **createGlobalOptionSet**<`T`>(globalOptionSetDefinition: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to create a Global Option Set definition

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetDefinition | `Object` |  Global Option Set Definition. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="createrelationship"></a>

###  createRelationship

▸ **createRelationship**<`T`>(relationshipDefinition: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to create a relationship definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| relationshipDefinition | `Object` |  Relationship Definition. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="createrequest-1"></a>

###  createRequest

▸ **createRequest**<`T`>(request: *[CreateRequest](callbacks-api-interfaces-dynamicswebapi.createrequest)*, successCallback?: *`function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to create a new record.

*__example__*: var lead = { subject: "Test WebAPI", firstname: "Test", lastname: "WebAPI", jobtitle: "Title" };

var request = { entity: lead, collection: "leads", returnRepresentation: true }

dynamicsWebApi.createRequest(request, function (response) { }, function (error) { });

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [CreateRequest](callbacks-api-interfaces-dynamicswebapi.createrequest) |  An object that represents all possible options for a current request. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="deleteglobaloptionset"></a>

###  deleteGlobalOptionSet

▸ **deleteGlobalOptionSet**(globalOptionSetKey: *`string`*, successCallback?: *`Function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to delete a Global Option Set.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetKey | `string` |  A String representing the GUID value or Alternate Key (such as Name). |
| `Optional` successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="deleterecord"></a>

###  deleteRecord

▸ **deleteRecord**(key: *`string`*, collection: *`string`*, successCallback?: *`Function`*, errorCallback?: *`function`*, propertyName?: *`string`*): `void`

Sends an asynchronous request to delete a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to delete. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` propertyName | `string` |  The name of the property which needs to be emptied. Instead of removing a whole record only the specified property will be cleared. |

**Returns:** `void`

___
<a id="deleterelationship"></a>

###  deleteRelationship

▸ **deleteRelationship**(metadataId: *`string`*, successCallback?: *`Function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to delete a relationship definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| metadataId | `string` |  A String representing the GUID value. |
| `Optional` successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="deleterequest-1"></a>

###  deleteRequest

▸ **deleteRequest**(request: *[DeleteRequest](callbacks-api-interfaces-dynamicswebapi.deleterequest)*, successCallback?: *`Function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to delete a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [DeleteRequest](callbacks-api-interfaces-dynamicswebapi.deleterequest) |  An object that represents all possible options for a current request. |
| `Optional` successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="disassociate"></a>

###  disassociate

▸ **disassociate**(collection: *`string`*, primaryKey: *`string`*, relationshipName: *`string`*, relatedKey: *`string`*, successCallback?: *`Function`*, errorCallback?: *`function`*, impersonateUserId?: *`string`*): `void`

Disassociate for a collection-valued navigation property.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  Primary Entity Collection name or Entity Name. |
| primaryKey | `string` |  Primary entity record id. |
| relationshipName | `string` |  Relationship name. |
| relatedKey | `string` |  Related entity record id. |
| `Optional` successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="disassociatesinglevalued"></a>

###  disassociateSingleValued

▸ **disassociateSingleValued**(collection: *`string`*, key: *`string`*, singleValuedNavigationPropertyName: *`string`*, successCallback?: *`Function`*, errorCallback?: *`function`*, impersonateUserId?: *`string`*): `void`

Removes a reference to an entity for a single-valued navigation property. (1:N)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| key | `string` |  Entity record Id that contains an attribute. |
| singleValuedNavigationPropertyName | `string` |  Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| `Optional` successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="downloadfile"></a>

###  downloadFile

▸ **downloadFile**(request: *[DownloadRequest](callbacks-api-interfaces-dynamicswebapi.downloadrequest)*, successCallback: *`function`*, errorCallback: *`function`*): `void`

Downloads a file from a file attribute

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [DownloadRequest](callbacks-api-interfaces-dynamicswebapi.downloadrequest) |  An object that represents all possible options for a current request. |
| successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="executebatch"></a>

###  executeBatch

▸ **executeBatch**(successCallback: *`Function`*, errorCallback: *`Function`*, request?: *[RequestBase](callbacks-api-interfaces-dynamicswebapi.requestbase)*): `void`

Executes a batch request. Please call DynamicsWebApi.startBatch() first to start a batch request.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` request | [RequestBase](callbacks-api-interfaces-dynamicswebapi.requestbase) |   |

**Returns:** `void`

___
<a id="executeboundaction"></a>

###  executeBoundAction

▸ **executeBoundAction**<`T`>(id: *`string`*, collection: *`string`*, actionName: *`string`*, requestObject: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*, impersonateUserId?: *`string`*): `void`

Executes a bound Web API action (bound to a particular entity record)

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| id | `string` |  A String representing the GUID value for the record (pass "null" for an optional parameter) |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| actionName | `string` |  The name of the Web API action. |
| requestObject | `Object` |  Action request body object. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executeboundfunction"></a>

###  executeBoundFunction

▸ **executeBoundFunction**<`T`>(id: *`string`*, collection: *`string`*, functionName: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, parameters?: *`Object`*, impersonateUserId?: *`string`*): `void`

Executes a bound function

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| id | `string` |  A String representing the GUID value for the record. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| functionName | `string` |  The name of the function. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` parameters | `Object` |  Function's input parameters. Example: { param1: "test", param2: 3 }. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executefetchxml"></a>

###  executeFetchXml

▸ **executeFetchXml**<`T`>(collection: *`string`*, fetchXml: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, includeAnnotations?: *`string`*, pageNumber?: *`number`*, pagingCookie?: *`string`*, impersonateUserId?: *`string`*): `void`

Sends an asynchronous request to count records. Returns: DWA.Types.FetchXmlResponse

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` pageNumber | `number` |  Page number. |
| `Optional` pagingCookie | `string` |  Paging cookie. For retrieving the first page, pagingCookie should be null. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executefetchxmlall"></a>

###  executeFetchXmlAll

▸ **executeFetchXmlAll**<`T`>(collection: *`string`*, fetchXml: *`string`*, successCallback: *`function`*, errorCallback: *`function`*, includeAnnotations?: *`string`*, impersonateUserId?: *`string`*): `void`

Sends an asynchronous request to execute FetchXml to retrieve all records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executeunboundaction"></a>

###  executeUnboundAction

▸ **executeUnboundAction**<`T`>(actionName: *`string`*, requestObject: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*, impersonateUserId?: *`string`*): `void`

Executes an unbound Web API action (not bound to a particular entity record)

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| actionName | `string` |  The name of the Web API action. |
| requestObject | `Object` |  Action request body object. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executeunboundfunction"></a>

###  executeUnboundFunction

▸ **executeUnboundFunction**<`T`>(functionName: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, parameters?: *`Object`*, impersonateUserId?: *`string`*): `void`

Executes an unbound function (not bound to a particular entity record)

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| functionName | `string` |  The name of the function. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` parameters | `Object` |  Function's input parameters. Example: { param1: "test", param2: 3 }. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="fetch"></a>

###  fetch

▸ **fetch**<`T`>(collection: *`string`*, fetchXml: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, includeAnnotations?: *`string`*, pageNumber?: *`number`*, pagingCookie?: *`string`*, impersonateUserId?: *`string`*): `void`

Sends an asynchronous request to count records. Returns: DWA.Types.FetchXmlResponse

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` pageNumber | `number` |  Page number. |
| `Optional` pagingCookie | `string` |  Paging cookie. For retrieving the first page, pagingCookie should be null. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="fetchall"></a>

###  fetchAll

▸ **fetchAll**<`T`>(collection: *`string`*, fetchXml: *`string`*, successCallback: *`function`*, errorCallback: *`function`*, includeAnnotations?: *`string`*, impersonateUserId?: *`string`*): `void`

Sends an asynchronous request to execute FetchXml to retrieve all records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="initializeinstance"></a>

###  initializeInstance

▸ **initializeInstance**(config?: *[Config](callbacks-api-interfaces-dynamicswebapi.config)*): [DynamicsWebApi](callbacks-api-classes-dynamicswebapi)

Creates a new instance of DynamicsWebApi

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` config | [Config](callbacks-api-interfaces-dynamicswebapi.config) |  configuration object. |

**Returns:** [DynamicsWebApi](callbacks-api-classes-dynamicswebapi)

___
<a id="retrieve"></a>

###  retrieve

▸ **retrieve**<`T`>(key: *`string`*, collection: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, select?: *`string`[]*, expand?: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand)[]*): `void`

Sends an asynchronous request to retrieve a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to retrieve. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |
| `Optional` expand | [Expand](callbacks-api-interfaces-dynamicswebapi.expand)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `void`

___
<a id="retrieveall"></a>

###  retrieveAll

▸ **retrieveAll**<`T`>(collection: *`string`*, successCallback: *`function`*, errorCallback: *`function`*, select?: *`string`[]*, filter?: *`string`*): `void`

Sends an asynchronous request to retrieve all records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |

**Returns:** `void`

___
<a id="retrieveallrequest"></a>

###  retrieveAllRequest

▸ **retrieveAllRequest**<`T`>(request: *[RetrieveMultipleRequest](callbacks-api-interfaces-dynamicswebapi.retrievemultiplerequest)*, successCallback: *`function`*, errorCallback: *`function`*): `void`

Sends an asynchronous request to retrieve all records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [RetrieveMultipleRequest](callbacks-api-interfaces-dynamicswebapi.retrievemultiplerequest) |  An object that represents all possible options for a current request. |
| successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="retrieveattribute"></a>

###  retrieveAttribute

▸ **retrieveAttribute**<`T`>(entityKey: *`string`*, attributeKey: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, attributeType?: *`string`*, select?: *`string`[]*, expand?: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand)[]*): `void`

Sends an asynchronous request to retrieve a specific attribute metadata for a specified entity definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeKey | `string` |  The Attribute Metadata id. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` attributeType | `string` |  Use this parameter to cast the Attribute to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` expand | [Expand](callbacks-api-interfaces-dynamicswebapi.expand)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `void`

___
<a id="retrieveattributes"></a>

###  retrieveAttributes

▸ **retrieveAttributes**<`T`>(entityKey: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, attributeType?: *`string`*, select?: *`string`[]*, filter?: *`string`*, expand?: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand)[]*): `void`

Sends an asynchronous request to retrieve attribute metadata for a specified entity definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` attributeType | `string` |  Use this parameter to cast the Attributes to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which attribute definitions will be returned. |
| `Optional` expand | [Expand](callbacks-api-interfaces-dynamicswebapi.expand)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `void`

___
<a id="retrieveentities"></a>

###  retrieveEntities

▸ **retrieveEntities**<`T`>(successCallback?: *`function`*, errorCallback?: *`function`*, select?: *`string`[]*, filter?: *`string`*): `void`

Sends an asynchronous request to retrieve entity definitions.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entity definitions will be returned. |

**Returns:** `void`

___
<a id="retrieveentity"></a>

###  retrieveEntity

▸ **retrieveEntity**<`T`>(entityKey: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, select?: *`string`[]*, expand?: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand)[]*): `void`

Sends an asynchronous request to retrieve a specific entity definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` expand | [Expand](callbacks-api-interfaces-dynamicswebapi.expand)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `void`

___
<a id="retrieveglobaloptionset"></a>

###  retrieveGlobalOptionSet

▸ **retrieveGlobalOptionSet**<`T`>(globalOptionSetKey: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, castType?: *`string`*, select?: *`string`[]*): `void`

Sends an asynchronous request to retrieve Global Option Set definitions.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetKey | `string` |  The Global Option Set MetadataID or Alternate Key (such as Name). |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` castType | `string` |  Use this parameter to cast a Global Option Set to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned |

**Returns:** `void`

___
<a id="retrieveglobaloptionsets"></a>

###  retrieveGlobalOptionSets

▸ **retrieveGlobalOptionSets**<`T`>(successCallback?: *`function`*, errorCallback?: *`function`*, castType?: *`string`*, select?: *`string`[]*): `void`

Sends an asynchronous request to retrieve Global Option Set definitions.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` castType | `string` |  Use this parameter to cast a Global Option Set to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned |

**Returns:** `void`

___
<a id="retrievemultiple"></a>

###  retrieveMultiple

▸ **retrieveMultiple**<`T`>(collection: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, select?: *`string`[]*, filter?: *`string`*, oDataLink?: *`string`*): `void`

Sends an asynchronous request to retrieve records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |
| `Optional` oDataLink | `string` |  Use this parameter to pass @odata.nextLink or @odata.deltaLink to return a necessary response. Pass null to retrieveMultipleOptions. |

**Returns:** `void`

___
<a id="retrievemultiplerequest-1"></a>

###  retrieveMultipleRequest

▸ **retrieveMultipleRequest**<`T`>(request: *[RetrieveMultipleRequest](callbacks-api-interfaces-dynamicswebapi.retrievemultiplerequest)*, successCallback?: *`function`*, errorCallback?: *`function`*, oDataLink?: *`string`*): `void`

Sends an asynchronous request to retrieve records.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [RetrieveMultipleRequest](callbacks-api-interfaces-dynamicswebapi.retrievemultiplerequest) |  An object that represents all possible options for a current request. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` oDataLink | `string` |  Use this parameter to pass @odata.nextLink or @odata.deltaLink to return a necessary response. Pass null to retrieveMultipleOptions. |

**Returns:** `void`

___
<a id="retrieverelationship"></a>

###  retrieveRelationship

▸ **retrieveRelationship**<`T`>(metadataId: *`string`*, successCallback?: *`function`*, errorCallback?: *`function`*, relationshipType?: *`string`*, select?: *`string`[]*): `void`

Sends an asynchronous request to retrieve a specific relationship definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| metadataId | `string` |  String representing the Metadata Id GUID. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` relationshipType | `string` |  Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |

**Returns:** `void`

___
<a id="retrieverelationships"></a>

###  retrieveRelationships

▸ **retrieveRelationships**<`T`>(successCallback?: *`function`*, errorCallback?: *`function`*, relationshipType?: *`string`*, select?: *`string`[]*, filter?: *`string`*): `void`

Sends an asynchronous request to retrieve relationship definitions.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` relationshipType | `string` |  Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which relationships will be returned. |

**Returns:** `void`

___
<a id="retrieverequest-1"></a>

###  retrieveRequest

▸ **retrieveRequest**<`T`>(request: *[RetrieveRequest](callbacks-api-interfaces-dynamicswebapi.retrieverequest)*, successCallback?: *`function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to retrieve a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [RetrieveRequest](callbacks-api-interfaces-dynamicswebapi.retrieverequest) |  An object that represents all possible options for a current request. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="setconfig"></a>

###  setConfig

▸ **setConfig**(config: *[Config](callbacks-api-interfaces-dynamicswebapi.config)*): `void`

Sets DynamicsWebApi configuration parameters.

*__example__*: dynamicsWebApi.setConfig({ webApiVersion: '9.1' });

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| config | [Config](callbacks-api-interfaces-dynamicswebapi.config) |  configuration object |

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

▸ **update**<`T`>(key: *`string`*, collection: *`string`*, object: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `void`

Sends an asynchronous request to update a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to update. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| object | `Object` |  A JavaScript object valid for update operations. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` prefer | `string` \| `string`[] |  If set to "return=representation" the function will return an updated object |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `void`

___
<a id="updateattribute"></a>

###  updateAttribute

▸ **updateAttribute**<`T`>(entityKey: *`string`*, attributeDefinition: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*, attributeType?: *`string`*, mergeLabels?: *`boolean`*): `void`

Sends an asynchronous request to update an attribute.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeDefinition | `Object` |  Object that describes the attribute. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` attributeType | `string` |  Use this parameter to cast the Attribute to a specific type. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `void`

___
<a id="updateentity"></a>

###  updateEntity

▸ **updateEntity**<`T`>(entityDefinition: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*, mergeLabels?: *`boolean`*): `void`

Sends an asynchronous request to update an entity definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityDefinition | `Object` |  Entity Definition. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `void`

___
<a id="updateglobaloptionset"></a>

###  updateGlobalOptionSet

▸ **updateGlobalOptionSet**<`T`>(globalOptionSetDefinition: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*, mergeLabels?: *`boolean`*): `void`

Sends an asynchronous request to update a Global Option Set.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetDefinition | `Object` |  Global Option Set Definition. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `void`

___
<a id="updaterelationship"></a>

###  updateRelationship

▸ **updateRelationship**<`T`>(relationshipDefinition: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*, relationshipType?: *`string`*, mergeLabels?: *`boolean`*): `void`

Sends an asynchronous request to update a relationship definition.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| relationshipDefinition | `Object` |  Relationship Definition. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` relationshipType | `string` |  Use this parameter to cast the Relationship to a specific type. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `void`

___
<a id="updaterequest-1"></a>

###  updateRequest

▸ **updateRequest**<`T`>(request: *[UpdateRequest](callbacks-api-interfaces-dynamicswebapi.updaterequest)*, successCallback?: *`function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to update a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [UpdateRequest](callbacks-api-interfaces-dynamicswebapi.updaterequest) |  An object that represents all possible options for a current request. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="updatesingleproperty"></a>

###  updateSingleProperty

▸ **updateSingleProperty**(key: *`string`*, collection: *`string`*, keyValuePair: *`Object`*, successCallback?: *`Function`*, errorCallback?: *`function`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `void`

Sends an asynchronous request to update a single value in the record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to update. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| keyValuePair | `Object` |  keyValuePair object with a logical name of the field as a key and a value to update with. Example: {subject: "Update Record"} |
| `Optional` successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` prefer | `string` \| `string`[] |  If set to "return=representation" the function will return an updated object |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `void`

___
<a id="uploadfile"></a>

###  uploadFile

▸ **uploadFile**(request: *[UploadRequest](callbacks-api-interfaces-dynamicswebapi.uploadrequest)*, successCallback: *`function`*, errorCallback: *`function`*): `void`

Uploads a file to a file attribute

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [UploadRequest](callbacks-api-interfaces-dynamicswebapi.uploadrequest) |  An object that represents all possible options for a current request. |
| successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="upsert"></a>

###  upsert

▸ **upsert**<`T`>(key: *`string`*, collection: *`string`*, object: *`Object`*, successCallback?: *`function`*, errorCallback?: *`function`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `void`

Sends an asynchronous request to upsert a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to upsert. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| object | `Object` |  A JavaScript object valid for update operations. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |
| `Optional` prefer | `string` \| `string`[] |  If set to "return=representation" the function will return an updated object |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `void`

___
<a id="upsertrequest-1"></a>

###  upsertRequest

▸ **upsertRequest**<`T`>(request: *[UpsertRequest](callbacks-api-interfaces-dynamicswebapi.upsertrequest)*, successCallback?: *`function`*, errorCallback?: *`function`*): `void`

Sends an asynchronous request to upsert a record.

**Type parameters:**

#### T 
**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [UpsertRequest](callbacks-api-interfaces-dynamicswebapi.upsertrequest) |  An object that represents all possible options for a current request. |
| `Optional` successCallback | `function` |  The function that will be passed through and be called by a successful response. |
| `Optional` errorCallback | `function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___

