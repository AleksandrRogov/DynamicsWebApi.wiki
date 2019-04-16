---
id: api-classes-dynamicswebapi
title: DynamicsWebApi
sidebar_label: DynamicsWebApi
---

[dynamics-web-api](callbacks-api-readme.md) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi.md)

## Class

## Hierarchy

**DynamicsWebApi**

### Interfaces

* [CRUDRequest](callbacks-api-interfaces-dynamicswebapi.crudrequest.md)
* [Config](callbacks-api-interfaces-dynamicswebapi.config.md)
* [CreateRequest](callbacks-api-interfaces-dynamicswebapi.createrequest.md)
* [DeleteRequest](callbacks-api-interfaces-dynamicswebapi.deleterequest.md)
* [Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)
* [OnTokenAcquiredCallback](callbacks-api-interfaces-dynamicswebapi.ontokenacquiredcallback.md)
* [Request](callbacks-api-interfaces-dynamicswebapi.request.md)
* [RequestError](callbacks-api-interfaces-dynamicswebapi.requesterror.md)
* [RetrieveMultipleRequest](callbacks-api-interfaces-dynamicswebapi.retrievemultiplerequest.md)
* [RetrieveRequest](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md)
* [UpdateRequest](callbacks-api-interfaces-dynamicswebapi.updaterequest.md)
* [UpdateRequestBase](callbacks-api-interfaces-dynamicswebapi.updaterequestbase.md)
* [UpsertRequest](callbacks-api-interfaces-dynamicswebapi.upsertrequest.md)
* [Utility](callbacks-api-interfaces-dynamicswebapi.utility.md)

### Constructors

* [constructor](callbacks-api-classes-dynamicswebapi.md#constructor)

### Properties

* [utility](callbacks-api-classes-dynamicswebapi.md#utility-1)

### Methods

* [associate](callbacks-api-classes-dynamicswebapi.md#associate)
* [associateSingleValued](callbacks-api-classes-dynamicswebapi.md#associatesinglevalued)
* [count](callbacks-api-classes-dynamicswebapi.md#count)
* [countAll](callbacks-api-classes-dynamicswebapi.md#countall)
* [create](callbacks-api-classes-dynamicswebapi.md#create)
* [createAttribute](callbacks-api-classes-dynamicswebapi.md#createattribute)
* [createEntity](callbacks-api-classes-dynamicswebapi.md#createentity)
* [createGlobalOptionSet](callbacks-api-classes-dynamicswebapi.md#createglobaloptionset)
* [createRelationship](callbacks-api-classes-dynamicswebapi.md#createrelationship)
* [createRequest](callbacks-api-classes-dynamicswebapi.md#createrequest-1)
* [deleteGlobalOptionSet](callbacks-api-classes-dynamicswebapi.md#deleteglobaloptionset)
* [deleteRecord](callbacks-api-classes-dynamicswebapi.md#deleterecord)
* [deleteRelationship](callbacks-api-classes-dynamicswebapi.md#deleterelationship)
* [deleteRequest](callbacks-api-classes-dynamicswebapi.md#deleterequest-1)
* [disassociate](callbacks-api-classes-dynamicswebapi.md#disassociate)
* [disassociateSingleValued](callbacks-api-classes-dynamicswebapi.md#disassociatesinglevalued)
* [executeBatch](callbacks-api-classes-dynamicswebapi.md#executebatch)
* [executeBoundAction](callbacks-api-classes-dynamicswebapi.md#executeboundaction)
* [executeBoundFunction](callbacks-api-classes-dynamicswebapi.md#executeboundfunction)
* [executeFetchXml](callbacks-api-classes-dynamicswebapi.md#executefetchxml)
* [executeFetchXmlAll](callbacks-api-classes-dynamicswebapi.md#executefetchxmlall)
* [executeUnboundAction](callbacks-api-classes-dynamicswebapi.md#executeunboundaction)
* [executeUnboundFunction](callbacks-api-classes-dynamicswebapi.md#executeunboundfunction)
* [fetch](callbacks-api-classes-dynamicswebapi.md#fetch)
* [fetchAll](callbacks-api-classes-dynamicswebapi.md#fetchall)
* [initializeInstance](callbacks-api-classes-dynamicswebapi.md#initializeinstance)
* [retrieve](callbacks-api-classes-dynamicswebapi.md#retrieve)
* [retrieveAll](callbacks-api-classes-dynamicswebapi.md#retrieveall)
* [retrieveAllRequest](callbacks-api-classes-dynamicswebapi.md#retrieveallrequest)
* [retrieveAttribute](callbacks-api-classes-dynamicswebapi.md#retrieveattribute)
* [retrieveAttributes](callbacks-api-classes-dynamicswebapi.md#retrieveattributes)
* [retrieveEntities](callbacks-api-classes-dynamicswebapi.md#retrieveentities)
* [retrieveEntity](callbacks-api-classes-dynamicswebapi.md#retrieveentity)
* [retrieveGlobalOptionSet](callbacks-api-classes-dynamicswebapi.md#retrieveglobaloptionset)
* [retrieveGlobalOptionSets](callbacks-api-classes-dynamicswebapi.md#retrieveglobaloptionsets)
* [retrieveMultiple](callbacks-api-classes-dynamicswebapi.md#retrievemultiple)
* [retrieveMultipleRequest](callbacks-api-classes-dynamicswebapi.md#retrievemultiplerequest-1)
* [retrieveRelationship](callbacks-api-classes-dynamicswebapi.md#retrieverelationship)
* [retrieveRelationships](callbacks-api-classes-dynamicswebapi.md#retrieverelationships)
* [retrieveRequest](callbacks-api-classes-dynamicswebapi.md#retrieverequest-1)
* [setConfig](callbacks-api-classes-dynamicswebapi.md#setconfig)
* [startBatch](callbacks-api-classes-dynamicswebapi.md#startbatch)
* [update](callbacks-api-classes-dynamicswebapi.md#update)
* [updateAttribute](callbacks-api-classes-dynamicswebapi.md#updateattribute)
* [updateEntity](callbacks-api-classes-dynamicswebapi.md#updateentity)
* [updateGlobalOptionSet](callbacks-api-classes-dynamicswebapi.md#updateglobaloptionset)
* [updateRelationship](callbacks-api-classes-dynamicswebapi.md#updaterelationship)
* [updateRequest](callbacks-api-classes-dynamicswebapi.md#updaterequest-1)
* [updateSingleProperty](callbacks-api-classes-dynamicswebapi.md#updatesingleproperty)
* [upsert](callbacks-api-classes-dynamicswebapi.md#upsert)
* [upsertRequest](callbacks-api-classes-dynamicswebapi.md#upsertrequest-1)

---

## Constructors

<a id="constructor"></a>

###  constructor

⊕ **new DynamicsWebApi**(config?: *[Config](callbacks-api-interfaces-dynamicswebapi.config.md)*): [DynamicsWebApi](callbacks-api-classes-dynamicswebapi.md)

DynamicsWebApi constructor

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` config | [Config](callbacks-api-interfaces-dynamicswebapi.config.md) |  DynamicsWebApi configuration |

**Returns:** [DynamicsWebApi](callbacks-api-classes-dynamicswebapi.md)

___

## Properties

<a id="utility-1"></a>

###  utility

**● utility**: *[Utility](callbacks-api-interfaces-dynamicswebapi.utility.md)*

___

## Methods

<a id="associate"></a>

###  associate

▸ **associate**(collection: *`string`*, primaryKey: *`string`*, relationshipName: *`string`*, relatedCollection: *`string`*, relatedKey: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, impersonateUserId?: *`string`*): `void`

Associate for a collection-valued navigation property. (1:N or N:N)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  Primary Entity Collection name or Entity Name. |
| primaryKey | `string` |  Primary entity record id. |
| relationshipName | `string` |  Relationship name. |
| relatedCollection | `string` |  Related Entity Collection name or Entity Name. |
| relatedKey | `string` |  Related entity record id. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="associatesinglevalued"></a>

###  associateSingleValued

▸ **associateSingleValued**(collection: *`string`*, key: *`string`*, singleValuedNavigationPropertyName: *`string`*, relatedCollection: *`string`*, relatedKey: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, impersonateUserId?: *`string`*): `void`

Associate for a single-valued navigation property. (1:N)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| key | `string` |  Entity record Id that contains an attribute. |
| singleValuedNavigationPropertyName | `string` |  Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| relatedCollection | `string` |  Related collection name that the lookup (attribute) points to. |
| relatedKey | `string` |  Related entity record id that needs to be associated. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="count"></a>

###  count

▸ **count**(collection: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, filter?: *`string`*): `void`

Sends an asynchronous request to count records. IMPORTANT! The count value does not represent the total number of entities in the system. It is limited by the maximum number of entities that can be returned. Returns: Number

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |

**Returns:** `void`

___
<a id="countall"></a>

###  countAll

▸ **countAll**(collection: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, filter?: *`string`*, select?: *`string`[]*): `void`

Sends an asynchronous request to count records. Returns: Number

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `void`

___
<a id="create"></a>

###  create

▸ **create**(object: *`Object`*, collection: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `void`

Sends an asynchronous request to create a new record.

*__example__*: var lead = { subject: "Test WebAPI", firstname: "Test", lastname: "WebAPI", jobtitle: "Title" };

dynamicsWebApi.create(lead, "leads", function (id) { }, function (error) { });

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| object | `Object` |  A JavaScript object valid for create operations. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` prefer | `string` \| `string`[] |  Sets a Prefer header value. For example: \['retrun=representation', 'odata.include-annotations="\*"'\]. |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `void`

___
<a id="createattribute"></a>

###  createAttribute

▸ **createAttribute**(entityKey: *`string`*, attributeDefinition: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to create an attribute.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeDefinition | `Object` |  Object that describes the attribute. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="createentity"></a>

###  createEntity

▸ **createEntity**(entityDefinition: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to create an entity definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityDefinition | `Object` |  Entity Definition. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="createglobaloptionset"></a>

###  createGlobalOptionSet

▸ **createGlobalOptionSet**(globalOptionSetDefinition: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to create a Global Option Set definition

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetDefinition | `Object` |  Global Option Set Definition. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="createrelationship"></a>

###  createRelationship

▸ **createRelationship**(relationshipDefinition: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to create a relationship definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| relationshipDefinition | `Object` |  Relationship Definition. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="createrequest-1"></a>

###  createRequest

▸ **createRequest**(request: *[CreateRequest](callbacks-api-interfaces-dynamicswebapi.createrequest.md)*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to create a new record.

*__example__*: var lead = { subject: "Test WebAPI", firstname: "Test", lastname: "WebAPI", jobtitle: "Title" };

var request = { entity: lead, collection: "leads", returnRepresentation: true }

dynamicsWebApi.createRequest(request, function (response) { }, function (error) { });

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [CreateRequest](callbacks-api-interfaces-dynamicswebapi.createrequest.md) |  An object that represents all possible options for a current request. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="deleteglobaloptionset"></a>

###  deleteGlobalOptionSet

▸ **deleteGlobalOptionSet**(globalOptionSetKey: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to delete a Global Option Set.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetKey | `string` |  A String representing the GUID value or Alternate Key (such as Name). |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="deleterecord"></a>

###  deleteRecord

▸ **deleteRecord**(key: *`string`*, collection: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, propertyName?: *`string`*): `void`

Sends an asynchronous request to delete a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to delete. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` propertyName | `string` |  The name of the property which needs to be emptied. Instead of removing a whole record only the specified property will be cleared. |

**Returns:** `void`

___
<a id="deleterelationship"></a>

###  deleteRelationship

▸ **deleteRelationship**(metadataId: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to delete a relationship definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| metadataId | `string` |  A String representing the GUID value. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="deleterequest-1"></a>

###  deleteRequest

▸ **deleteRequest**(request: *[DeleteRequest](callbacks-api-interfaces-dynamicswebapi.deleterequest.md)*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to delete a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [DeleteRequest](callbacks-api-interfaces-dynamicswebapi.deleterequest.md) |  An object that represents all possible options for a current request. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="disassociate"></a>

###  disassociate

▸ **disassociate**(collection: *`string`*, primaryKey: *`string`*, relationshipName: *`string`*, relatedKey: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, impersonateUserId?: *`string`*): `void`

Disassociate for a collection-valued navigation property.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  Primary Entity Collection name or Entity Name. |
| primaryKey | `string` |  Primary entity record id. |
| relationshipName | `string` |  Relationship name. |
| relatedKey | `string` |  Related entity record id. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="disassociatesinglevalued"></a>

###  disassociateSingleValued

▸ **disassociateSingleValued**(collection: *`string`*, key: *`string`*, singleValuedNavigationPropertyName: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, impersonateUserId?: *`string`*): `void`

Removes a reference to an entity for a single-valued navigation property. (1:N)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| key | `string` |  Entity record Id that contains an attribute. |
| singleValuedNavigationPropertyName | `string` |  Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executebatch"></a>

###  executeBatch

▸ **executeBatch**(successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Executes a batch request. Please call DynamicsWebApi.startBatch() first to start a batch request.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="executeboundaction"></a>

###  executeBoundAction

▸ **executeBoundAction**(id: *`string`*, collection: *`string`*, actionName: *`string`*, requestObject: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*, impersonateUserId?: *`string`*): `void`

Executes a bound Web API action (bound to a particular entity record)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| id | `string` |  A String representing the GUID value for the record. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| actionName | `string` |  The name of the Web API action. |
| requestObject | `Object` |  Action request body object. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executeboundfunction"></a>

###  executeBoundFunction

▸ **executeBoundFunction**(id: *`string`*, collection: *`string`*, functionName: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, parameters?: *`Object`*, impersonateUserId?: *`string`*): `void`

Executes a bound function

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| id | `string` |  A String representing the GUID value for the record. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| functionName | `string` |  The name of the function. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` parameters | `Object` |  Function's input parameters. Example: { param1: "test", param2: 3 }. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executefetchxml"></a>

###  executeFetchXml

▸ **executeFetchXml**(collection: *`string`*, fetchXml: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, includeAnnotations?: *`string`*, pageNumber?: *`number`*, pagingCookie?: *`string`*, impersonateUserId?: *`string`*): `void`

Sends an asynchronous request to count records. Returns: DWA.Types.FetchXmlResponse

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` pageNumber | `number` |  Page number. |
| `Optional` pagingCookie | `string` |  Paging cookie. For retrieving the first page, pagingCookie should be null. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executefetchxmlall"></a>

###  executeFetchXmlAll

▸ **executeFetchXmlAll**(collection: *`string`*, fetchXml: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, includeAnnotations?: *`string`*, impersonateUserId?: *`string`*): `void`

Sends an asynchronous request to execute FetchXml to retrieve all records.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executeunboundaction"></a>

###  executeUnboundAction

▸ **executeUnboundAction**(actionName: *`string`*, requestObject: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*, impersonateUserId?: *`string`*): `void`

Executes an unbound Web API action (not bound to a particular entity record)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| actionName | `string` |  The name of the Web API action. |
| requestObject | `Object` |  Action request body object. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="executeunboundfunction"></a>

###  executeUnboundFunction

▸ **executeUnboundFunction**(functionName: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, parameters?: *`Object`*, impersonateUserId?: *`string`*): `void`

Executes an unbound function (not bound to a particular entity record)

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| functionName | `string` |  The name of the function. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` parameters | `Object` |  Function's input parameters. Example: { param1: "test", param2: 3 }. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="fetch"></a>

###  fetch

▸ **fetch**(collection: *`string`*, fetchXml: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, includeAnnotations?: *`string`*, pageNumber?: *`number`*, pagingCookie?: *`string`*, impersonateUserId?: *`string`*): `void`

Sends an asynchronous request to count records. Returns: DWA.Types.FetchXmlResponse

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` pageNumber | `number` |  Page number. |
| `Optional` pagingCookie | `string` |  Paging cookie. For retrieving the first page, pagingCookie should be null. |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="fetchall"></a>

###  fetchAll

▸ **fetchAll**(collection: *`string`*, fetchXml: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, includeAnnotations?: *`string`*, impersonateUserId?: *`string`*): `void`

Sends an asynchronous request to execute FetchXml to retrieve all records.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| fetchXml | `string` |  FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` includeAnnotations | `string` |  Use this parameter to include annotations to a result. For example: \* or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `Optional` impersonateUserId | `string` |  A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

**Returns:** `void`

___
<a id="initializeinstance"></a>

###  initializeInstance

▸ **initializeInstance**(config?: *[Config](callbacks-api-interfaces-dynamicswebapi.config.md)*): [DynamicsWebApi](callbacks-api-classes-dynamicswebapi.md)

Creates a new instance of DynamicsWebApi

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| `Optional` config | [Config](callbacks-api-interfaces-dynamicswebapi.config.md) |  configuration object. |

**Returns:** [DynamicsWebApi](callbacks-api-classes-dynamicswebapi.md)

___
<a id="retrieve"></a>

###  retrieve

▸ **retrieve**(key: *`string`*, collection: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, select?: *`string`[]*, expand?: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)[]*): `void`

Sends an asynchronous request to retrieve a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to retrieve. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |
| `Optional` expand | [Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `void`

___
<a id="retrieveall"></a>

###  retrieveAll

▸ **retrieveAll**(collection: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, select?: *`string`[]*, filter?: *`string`*): `void`

Sends an asynchronous request to retrieve all records.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |

**Returns:** `void`

___
<a id="retrieveallrequest"></a>

###  retrieveAllRequest

▸ **retrieveAllRequest**(request: *[RetrieveMultipleRequest](callbacks-api-interfaces-dynamicswebapi.retrievemultiplerequest.md)*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to retrieve all records.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [RetrieveMultipleRequest](callbacks-api-interfaces-dynamicswebapi.retrievemultiplerequest.md) |  An object that represents all possible options for a current request. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="retrieveattribute"></a>

###  retrieveAttribute

▸ **retrieveAttribute**(entityKey: *`string`*, attributeKey: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, attributeType?: *`string`*, select?: *`string`[]*, expand?: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)[]*): `void`

Sends an asynchronous request to retrieve a specific attribute metadata for a specified entity definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeKey | `string` |  The Attribute Metadata id. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` attributeType | `string` |  Use this parameter to cast the Attribute to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` expand | [Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `void`

___
<a id="retrieveattributes"></a>

###  retrieveAttributes

▸ **retrieveAttributes**(entityKey: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, attributeType?: *`string`*, select?: *`string`[]*, filter?: *`string`*, expand?: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)[]*): `void`

Sends an asynchronous request to retrieve attribute metadata for a specified entity definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` attributeType | `string` |  Use this parameter to cast the Attributes to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which attribute definitions will be returned. |
| `Optional` expand | [Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `void`

___
<a id="retrieveentities"></a>

###  retrieveEntities

▸ **retrieveEntities**(successCallback: *`Function`*, errorCallback: *`Function`*, select?: *`string`[]*, filter?: *`string`*): `void`

Sends an asynchronous request to retrieve entity definitions.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entity definitions will be returned. |

**Returns:** `void`

___
<a id="retrieveentity"></a>

###  retrieveEntity

▸ **retrieveEntity**(entityKey: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, select?: *`string`[]*, expand?: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)[]*): `void`

Sends an asynchronous request to retrieve a specific entity definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` expand | [Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)[] |  A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

**Returns:** `void`

___
<a id="retrieveglobaloptionset"></a>

###  retrieveGlobalOptionSet

▸ **retrieveGlobalOptionSet**(globalOptionSetKey: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, castType?: *`string`*, select?: *`string`[]*): `void`

Sends an asynchronous request to retrieve Global Option Set definitions.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetKey | `string` |  The Global Option Set MetadataID or Alternate Key (such as Name). |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` castType | `string` |  Use this parameter to cast a Global Option Set to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned |

**Returns:** `void`

___
<a id="retrieveglobaloptionsets"></a>

###  retrieveGlobalOptionSets

▸ **retrieveGlobalOptionSets**(successCallback: *`Function`*, errorCallback: *`Function`*, castType?: *`string`*, select?: *`string`[]*): `void`

Sends an asynchronous request to retrieve Global Option Set definitions.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` castType | `string` |  Use this parameter to cast a Global Option Set to a specific type. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned |

**Returns:** `void`

___
<a id="retrievemultiple"></a>

###  retrieveMultiple

▸ **retrieveMultiple**(collection: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, select?: *`string`[]*, filter?: *`string`*, nextPageLink?: *`string`*): `void`

Sends an asynchronous request to retrieve records.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` select | `string`[] |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which entities will be returned. |
| `Optional` nextPageLink | `string` |  Use the value of the @odata.nextLink property with a new GET request to return the next page of data. Pass null to retrieveMultipleOptions. |

**Returns:** `void`

___
<a id="retrievemultiplerequest-1"></a>

###  retrieveMultipleRequest

▸ **retrieveMultipleRequest**(request: *[RetrieveMultipleRequest](callbacks-api-interfaces-dynamicswebapi.retrievemultiplerequest.md)*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to retrieve records.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [RetrieveMultipleRequest](callbacks-api-interfaces-dynamicswebapi.retrievemultiplerequest.md) |  An object that represents all possible options for a current request. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="retrieverelationship"></a>

###  retrieveRelationship

▸ **retrieveRelationship**(metadataId: *`string`*, successCallback: *`Function`*, errorCallback: *`Function`*, relationshipType?: *`string`*, select?: *`string`[]*): `void`

Sends an asynchronous request to retrieve a specific relationship definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| metadataId | `string` |  String representing the Metadata Id GUID. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` relationshipType | `string` |  Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |

**Returns:** `void`

___
<a id="retrieverelationships"></a>

###  retrieveRelationships

▸ **retrieveRelationships**(successCallback: *`Function`*, errorCallback: *`Function`*, relationshipType?: *`string`*, select?: *`string`[]*, filter?: *`string`*): `void`

Sends an asynchronous request to retrieve relationship definitions.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` relationshipType | `string` |  Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| `Optional` select | `string`[] |  Use the $select system query option to limit the properties returned. |
| `Optional` filter | `string` |  Use the $filter system query option to set criteria for which relationships will be returned. |

**Returns:** `void`

___
<a id="retrieverequest-1"></a>

###  retrieveRequest

▸ **retrieveRequest**(request: *[RetrieveRequest](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md)*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to retrieve a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [RetrieveRequest](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md) |  An object that represents all possible options for a current request. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="setconfig"></a>

###  setConfig

▸ **setConfig**(config: *[Config](callbacks-api-interfaces-dynamicswebapi.config.md)*): `void`

Sets DynamicsWebApi configuration parameters.

*__example__*: dynamicsWebApi.setConfig({ webApiVersion: '9.0' });

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| config | [Config](callbacks-api-interfaces-dynamicswebapi.config.md) |  configuration object |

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

▸ **update**(key: *`string`*, collection: *`string`*, object: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `void`

Sends an asynchronous request to update a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to update. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| object | `Object` |  A JavaScript object valid for update operations. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` prefer | `string` \| `string`[] |  If set to "return=representation" the function will return an updated object |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `void`

___
<a id="updateattribute"></a>

###  updateAttribute

▸ **updateAttribute**(entityKey: *`string`*, attributeDefinition: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*, attributeType?: *`string`*, mergeLabels?: *`boolean`*): `void`

Sends an asynchronous request to update an attribute.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityKey | `string` |  The Entity MetadataId or Alternate Key (such as LogicalName). |
| attributeDefinition | `Object` |  Object that describes the attribute. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` attributeType | `string` |  Use this parameter to cast the Attribute to a specific type. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `void`

___
<a id="updateentity"></a>

###  updateEntity

▸ **updateEntity**(entityDefinition: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*, mergeLabels?: *`boolean`*): `void`

Sends an asynchronous request to update an entity definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| entityDefinition | `Object` |  Entity Definition. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `void`

___
<a id="updateglobaloptionset"></a>

###  updateGlobalOptionSet

▸ **updateGlobalOptionSet**(globalOptionSetDefinition: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*, mergeLabels?: *`boolean`*): `void`

Sends an asynchronous request to update a Global Option Set.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| globalOptionSetDefinition | `Object` |  Global Option Set Definition. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `void`

___
<a id="updaterelationship"></a>

###  updateRelationship

▸ **updateRelationship**(relationshipDefinition: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*, relationshipType?: *`string`*, mergeLabels?: *`boolean`*): `void`

Sends an asynchronous request to update a relationship definition.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| relationshipDefinition | `Object` |  Relationship Definition. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` relationshipType | `string` |  Use this parameter to cast the Relationship to a specific type. |
| `Optional` mergeLabels | `boolean` |  Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

**Returns:** `void`

___
<a id="updaterequest-1"></a>

###  updateRequest

▸ **updateRequest**(request: *[UpdateRequest](callbacks-api-interfaces-dynamicswebapi.updaterequest.md)*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to update a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [UpdateRequest](callbacks-api-interfaces-dynamicswebapi.updaterequest.md) |  An object that represents all possible options for a current request. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___
<a id="updatesingleproperty"></a>

###  updateSingleProperty

▸ **updateSingleProperty**(key: *`string`*, collection: *`string`*, keyValuePair: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `void`

Sends an asynchronous request to update a single value in the record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to update. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| keyValuePair | `Object` |  keyValuePair object with a logical name of the field as a key and a value to update with. Example: {subject: "Update Record"} |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` prefer | `string` \| `string`[] |  If set to "return=representation" the function will return an updated object |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `void`

___
<a id="upsert"></a>

###  upsert

▸ **upsert**(key: *`string`*, collection: *`string`*, object: *`Object`*, successCallback: *`Function`*, errorCallback: *`Function`*, prefer?: *`string` \| `string`[]*, select?: *`string`[]*): `void`

Sends an asynchronous request to upsert a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| key | `string` |  A String representing the GUID value or Alternate Key(s) for the record to upsert. |
| collection | `string` |  The name of the Entity Collection or Entity Logical name. |
| object | `Object` |  A JavaScript object valid for update operations. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |
| `Optional` prefer | `string` \| `string`[] |  If set to "return=representation" the function will return an updated object |
| `Optional` select | `string`[] |  An Array representing the $select Query Option to control which attributes will be returned. |

**Returns:** `void`

___
<a id="upsertrequest-1"></a>

###  upsertRequest

▸ **upsertRequest**(request: *[UpsertRequest](callbacks-api-interfaces-dynamicswebapi.upsertrequest.md)*, successCallback: *`Function`*, errorCallback: *`Function`*): `void`

Sends an asynchronous request to upsert a record.

**Parameters:**

| Name | Type | Description |
| ------ | ------ | ------ |
| request | [UpsertRequest](callbacks-api-interfaces-dynamicswebapi.upsertrequest.md) |  An object that represents all possible options for a current request. |
| successCallback | `Function` |  The function that will be passed through and be called by a successful response. |
| errorCallback | `Function` |  The function that will be passed through and be called by a failed response. |

**Returns:** `void`

___

