# Class: DynamicsWebApi

## Table of contents

### Constructors

- [constructor](../wiki/v1-DynamicsWebApi#constructor)

### Properties

- [Utility](../wiki/v1-DynamicsWebApi#utility)
- [utility](../wiki/v1-DynamicsWebApi#utility-1)

### Methods

- [associate](../wiki/v1-DynamicsWebApi#associate)
- [associateSingleValued](../wiki/v1-DynamicsWebApi#associatesinglevalued)
- [count](../wiki/v1-DynamicsWebApi#count)
- [countAll](../wiki/v1-DynamicsWebApi#countall)
- [create](../wiki/v1-DynamicsWebApi#create)
- [createAttribute](../wiki/v1-DynamicsWebApi#createattribute)
- [createEntity](../wiki/v1-DynamicsWebApi#createentity)
- [createGlobalOptionSet](../wiki/v1-DynamicsWebApi#createglobaloptionset)
- [createRelationship](../wiki/v1-DynamicsWebApi#createrelationship)
- [createRequest](../wiki/v1-DynamicsWebApi#createrequest)
- [deleteGlobalOptionSet](../wiki/v1-DynamicsWebApi#deleteglobaloptionset)
- [deleteRecord](../wiki/v1-DynamicsWebApi#deleterecord)
- [deleteRelationship](../wiki/v1-DynamicsWebApi#deleterelationship)
- [deleteRequest](../wiki/v1-DynamicsWebApi#deleterequest)
- [disassociate](../wiki/v1-DynamicsWebApi#disassociate)
- [disassociateSingleValued](../wiki/v1-DynamicsWebApi#disassociatesinglevalued)
- [downloadFile](../wiki/v1-DynamicsWebApi#downloadfile)
- [executeBatch](../wiki/v1-DynamicsWebApi#executebatch)
- [executeBoundAction](../wiki/v1-DynamicsWebApi#executeboundaction)
- [executeBoundFunction](../wiki/v1-DynamicsWebApi#executeboundfunction)
- [executeFetchXml](../wiki/v1-DynamicsWebApi#executefetchxml)
- [executeFetchXmlAll](../wiki/v1-DynamicsWebApi#executefetchxmlall)
- [executeUnboundAction](../wiki/v1-DynamicsWebApi#executeunboundaction)
- [executeUnboundFunction](../wiki/v1-DynamicsWebApi#executeunboundfunction)
- [fetch](../wiki/v1-DynamicsWebApi#fetch)
- [fetchAll](../wiki/v1-DynamicsWebApi#fetchall)
- [initializeInstance](../wiki/v1-DynamicsWebApi#initializeinstance)
- [retrieve](../wiki/v1-DynamicsWebApi#retrieve)
- [retrieveAll](../wiki/v1-DynamicsWebApi#retrieveall)
- [retrieveAllRequest](../wiki/v1-DynamicsWebApi#retrieveallrequest)
- [retrieveAttribute](../wiki/v1-DynamicsWebApi#retrieveattribute)
- [retrieveAttributes](../wiki/v1-DynamicsWebApi#retrieveattributes)
- [retrieveEntities](../wiki/v1-DynamicsWebApi#retrieveentities)
- [retrieveEntity](../wiki/v1-DynamicsWebApi#retrieveentity)
- [retrieveGlobalOptionSet](../wiki/v1-DynamicsWebApi#retrieveglobaloptionset)
- [retrieveGlobalOptionSets](../wiki/v1-DynamicsWebApi#retrieveglobaloptionsets)
- [retrieveMultiple](../wiki/v1-DynamicsWebApi#retrievemultiple)
- [retrieveMultipleRequest](../wiki/v1-DynamicsWebApi#retrievemultiplerequest)
- [retrieveRelationship](../wiki/v1-DynamicsWebApi#retrieverelationship)
- [retrieveRelationships](../wiki/v1-DynamicsWebApi#retrieverelationships)
- [retrieveRequest](../wiki/v1-DynamicsWebApi#retrieverequest)
- [setConfig](../wiki/v1-DynamicsWebApi#setconfig)
- [startBatch](../wiki/v1-DynamicsWebApi#startbatch)
- [update](../wiki/v1-DynamicsWebApi#update)
- [updateAttribute](../wiki/v1-DynamicsWebApi#updateattribute)
- [updateEntity](../wiki/v1-DynamicsWebApi#updateentity)
- [updateGlobalOptionSet](../wiki/v1-DynamicsWebApi#updateglobaloptionset)
- [updateRelationship](../wiki/v1-DynamicsWebApi#updaterelationship)
- [updateRequest](../wiki/v1-DynamicsWebApi#updaterequest)
- [updateSingleProperty](../wiki/v1-DynamicsWebApi#updatesingleproperty)
- [uploadFile](../wiki/v1-DynamicsWebApi#uploadfile)
- [upsert](../wiki/v1-DynamicsWebApi#upsert)
- [upsertRequest](../wiki/v1-DynamicsWebApi#upsertrequest)

## Constructors

### constructor

• **new DynamicsWebApi**(`config?`)

DynamicsWebApi constructor

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `config?` | [`Config`](../wiki/v1-DynamicsWebApi.Config) | DynamicsWebApi configuration |

## Properties

### Utility

• **Utility**: [`Utility`](../wiki/v1-DynamicsWebApi.Utility)

Utility functions

___

### utility

• **utility**: [`Utility`](../wiki/v1-DynamicsWebApi.Utility)

Utility functions

**`Deprecated`**

please use dynamicsWebApi.Utility instead

## Methods

### associate

▸ **associate**(`collection`, `primaryKey`, `relationshipName`, `relatedCollection`, `relatedKey`, `impersonateUserId?`): `Promise`<`any`\>

Associate for a collection-valued navigation property. (1:N or N:N)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | Primary Entity Collection name or Entity Name. |
| `primaryKey` | `string` | Primary entity record id. |
| `relationshipName` | `string` | Relationship name. |
| `relatedCollection` | `string` | Related Entity Collection name or Entity Name. |
| `relatedKey` | `string` | Related entity record id. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<`any`\>

___

### associateSingleValued

▸ **associateSingleValued**(`collection`, `key`, `singleValuedNavigationPropertyName`, `relatedCollection`, `relatedKey`, `impersonateUserId?`): `Promise`<`any`\>

Associate for a single-valued navigation property. (1:N)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `key` | `string` | Entity record Id that contains an attribute. |
| `singleValuedNavigationPropertyName` | `string` | Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| `relatedCollection` | `string` | Related collection name that the lookup (attribute) points to. |
| `relatedKey` | `string` | Related entity record id that needs to be associated. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<`any`\>

___

### count

▸ **count**(`collection`, `filter?`): `Promise`<`number`\>

Sends an asynchronous request to count records. IMPORTANT! The count value does not represent the total number of entities in the system. It is limited by the maximum number of entities that can be returned. Returns: Number

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. |

#### Returns

`Promise`<`number`\>

___

### countAll

▸ **countAll**(`collection`, `filter?`, `select?`): `Promise`<`number`\>

Sends an asynchronous request to count records. Returns: Number

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |

#### Returns

`Promise`<`number`\>

___

### create

▸ **create**<`T`\>(`object`, `collection`, `prefer?`, `select?`): `Promise`<`T`\>

Sends an asynchronous request to create a new record.

**`Deprecated`**

Please use "createRequest". It will be easier to fix breaking changes once v2 is realeased.

**`Example`**

```ts
var lead = {
   subject: "Test WebAPI",
   firstname: "Test",
   lastname: "WebAPI",
   jobtitle: "Title"
};

dynamicsWebApi.create(lead, "leads").then(function (id) {
}.catch(function (error) {
});
```

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `object` | `T` | A JavaScript object valid for create operations. |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `prefer?` | `string` \| `string`[] | Sets a Prefer header value. For example: ['retrun=representation', 'odata.include-annotations="*"']. |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |

#### Returns

`Promise`<`T`\>

___

### createAttribute

▸ **createAttribute**<`T`\>(`entityKey`, `attributeDefinition`): `Promise`<`T`\>

Sends an asynchronous request to create an attribute.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityKey` | `string` | The Entity MetadataId or Alternate Key (such as LogicalName). |
| `attributeDefinition` | `Object` | Object that describes the attribute. |

#### Returns

`Promise`<`T`\>

___

### createEntity

▸ **createEntity**<`T`\>(`entityDefinition`): `Promise`<`T`\>

Sends an asynchronous request to create an entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityDefinition` | `Object` | Entity Definition. |

#### Returns

`Promise`<`T`\>

___

### createGlobalOptionSet

▸ **createGlobalOptionSet**<`T`\>(`globalOptionSetDefinition`): `Promise`<`T`\>

Sends an asynchronous request to create a Global Option Set definition

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `globalOptionSetDefinition` | `Object` | Global Option Set Definition. |

#### Returns

`Promise`<`T`\>

___

### createRelationship

▸ **createRelationship**<`T`\>(`relationshipDefinition`): `Promise`<`T`\>

Sends an asynchronous request to create a relationship definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `relationshipDefinition` | `Object` | Relationship Definition. |

#### Returns

`Promise`<`T`\>

___

### createRequest

▸ **createRequest**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to create a new record.

**`Example`**

```ts
var lead = {
   subject: "Test WebAPI",
   firstname: "Test",
   lastname: "WebAPI",
   jobtitle: "Title"
};

var request = {
   entity: lead,
   collection: "leads",
   returnRepresentation: true
}

dynamicsWebApi.createRequest(request).then(function (response) {
}.catch(function (error) {
});
```

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`CreateRequest`](../wiki/v1-DynamicsWebApi.CreateRequest)<`T`\> | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

___

### deleteGlobalOptionSet

▸ **deleteGlobalOptionSet**(`globalOptionSetKey`): `Promise`<`any`\>

Sends an asynchronous request to delete a Global Option Set.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `globalOptionSetKey` | `string` | A String representing the GUID value or Alternate Key (such as Name). |

#### Returns

`Promise`<`any`\>

___

### deleteRecord

▸ **deleteRecord**(`key`, `collection`, `propertyName?`): `Promise`<`any`\>

Sends an asynchronous request to delete a record.

**`Deprecated`**

Please use "deleteRequest". It will be easier to fix breaking changes once v2 is realeased.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `key` | `string` | A String representing the GUID value or Alternate Key(s) for the record to delete. |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `propertyName?` | `string` | The name of the property which needs to be emptied. Instead of removing a whole record only the specified property will be cleared. |

#### Returns

`Promise`<`any`\>

___

### deleteRelationship

▸ **deleteRelationship**(`metadataId`): `Promise`<`any`\>

Sends an asynchronous request to delete a relationship definition.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `metadataId` | `string` | A String representing the GUID value. |

#### Returns

`Promise`<`any`\>

___

### deleteRequest

▸ **deleteRequest**(`request`): `Promise`<`any`\>

Sends an asynchronous request to delete a record.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DeleteRequest`](../wiki/v1-DynamicsWebApi.DeleteRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`any`\>

___

### disassociate

▸ **disassociate**(`collection`, `primaryKey`, `relationshipName`, `relatedKey`, `impersonateUserId?`): `Promise`<`any`\>

Disassociate for a collection-valued navigation property.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | Primary Entity Collection name or Entity Name. |
| `primaryKey` | `string` | Primary entity record id. |
| `relationshipName` | `string` | Relationship name. |
| `relatedKey` | `string` | Related entity record id. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<`any`\>

___

### disassociateSingleValued

▸ **disassociateSingleValued**(`collection`, `key`, `singleValuedNavigationPropertyName`, `impersonateUserId?`): `Promise`<`any`\>

Removes a reference to an entity for a single-valued navigation property. (1:N)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `key` | `string` | Entity record Id that contains an attribute. |
| `singleValuedNavigationPropertyName` | `string` | Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<`any`\>

___

### downloadFile

▸ **downloadFile**(`request`): `Promise`<[`DownloadResponse`](../wiki/v1-DynamicsWebApi.DownloadResponse)\>

Downloads a file from a file attribute

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DownloadRequest`](../wiki/v1-DynamicsWebApi.DownloadRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`DownloadResponse`](../wiki/v1-DynamicsWebApi.DownloadResponse)\>

___

### executeBatch

▸ **executeBatch**(`request?`): `Promise`<`any`[]\>

Executes a batch request. Please call DynamicsWebApi.startBatch() first to start a batch request.

#### Parameters

| Name | Type |
| :------ | :------ |
| `request?` | [`BatchRequest`](../wiki/v1-DynamicsWebApi.BatchRequest) |

#### Returns

`Promise`<`any`[]\>

___

### executeBoundAction

▸ **executeBoundAction**<`T`\>(`id`, `collection`, `actionName`, `requestObject?`, `impersonateUserId?`): `Promise`<`T`\>

Executes a bound Web API action (bound to a particular entity record)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `id` | `string` | A String representing the GUID value for the record (pass "null" for an optional parameter) |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `actionName` | `string` | The name of the Web API action. |
| `requestObject?` | `Object` | Action request body object. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<`T`\>

___

### executeBoundFunction

▸ **executeBoundFunction**<`T`\>(`id`, `collection`, `functionName`, `parameters?`, `impersonateUserId?`): `Promise`<`T`\>

Executes a bound function

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `id` | `string` | A String representing the GUID value for the record. |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `functionName` | `string` | The name of the function. |
| `parameters?` | `Object` | Function's input parameters. Example: { param1: "test", param2: 3 }. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<`T`\>

___

### executeFetchXml

▸ **executeFetchXml**<`T`\>(`collection`, `fetchXml`, `includeAnnotations?`, `pageNumber?`, `pagingCookie?`, `impersonateUserId?`): `Promise`<[`FetchXmlResponse`](../wiki/v1-DynamicsWebApi.FetchXmlResponse)<`T`\>\>

Sends an asynchronous request to count records. Returns: DWA.Types.FetchXmlResponse

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `fetchXml` | `string` | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| `includeAnnotations?` | `string` | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `pageNumber?` | `number` | Page number. |
| `pagingCookie?` | `string` | Paging cookie. For retrieving the first page, pagingCookie should be null. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<[`FetchXmlResponse`](../wiki/v1-DynamicsWebApi.FetchXmlResponse)<`T`\>\>

___

### executeFetchXmlAll

▸ **executeFetchXmlAll**<`T`\>(`collection`, `fetchXml`, `includeAnnotations?`, `impersonateUserId?`): `Promise`<[`MultipleResponse`](../wiki/v1-DynamicsWebApi.MultipleResponse)<`T`\>\>

Sends an asynchronous request to execute FetchXml to retrieve all records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `fetchXml` | `string` | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| `includeAnnotations?` | `string` | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<[`MultipleResponse`](../wiki/v1-DynamicsWebApi.MultipleResponse)<`T`\>\>

___

### executeUnboundAction

▸ **executeUnboundAction**<`T`\>(`actionName`, `requestObject?`, `impersonateUserId?`): `Promise`<`T`\>

Executes an unbound Web API action (not bound to a particular entity record)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `actionName` | `string` | The name of the Web API action. |
| `requestObject?` | `Object` | Action request body object. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<`T`\>

___

### executeUnboundFunction

▸ **executeUnboundFunction**<`T`\>(`functionName`, `parameters?`, `impersonateUserId?`): `Promise`<`T`\>

Executes an unbound function (not bound to a particular entity record)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `functionName` | `string` | The name of the function. |
| `parameters?` | `Object` | Function's input parameters. Example: { param1: "test", param2: 3 }. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<`T`\>

___

### fetch

▸ **fetch**<`T`\>(`collection`, `fetchXml`, `includeAnnotations?`, `pageNumber?`, `pagingCookie?`, `impersonateUserId?`): `Promise`<[`FetchXmlResponse`](../wiki/v1-DynamicsWebApi.FetchXmlResponse)<`T`\>\>

Sends an asynchronous request to count records. Returns: DWA.Types.FetchXmlResponse

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `fetchXml` | `string` | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| `includeAnnotations?` | `string` | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `pageNumber?` | `number` | Page number. |
| `pagingCookie?` | `string` | Paging cookie. For retrieving the first page, pagingCookie should be null. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<[`FetchXmlResponse`](../wiki/v1-DynamicsWebApi.FetchXmlResponse)<`T`\>\>

___

### fetchAll

▸ **fetchAll**<`T`\>(`collection`, `fetchXml`, `includeAnnotations?`, `impersonateUserId?`): `Promise`<[`MultipleResponse`](../wiki/v1-DynamicsWebApi.MultipleResponse)<`T`\>\>

Sends an asynchronous request to execute FetchXml to retrieve all records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `fetchXml` | `string` | FetchXML is a proprietary query language that provides capabilities to perform aggregation. |
| `includeAnnotations?` | `string` | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`Promise`<[`MultipleResponse`](../wiki/v1-DynamicsWebApi.MultipleResponse)<`T`\>\>

___

### initializeInstance

▸ **initializeInstance**(`config?`): [`DynamicsWebApi`](../wiki/v1-DynamicsWebApi)

Creates a new instance of DynamicsWebApi

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `config?` | [`Config`](../wiki/v1-DynamicsWebApi.Config) | configuration object. |

#### Returns

[`DynamicsWebApi`](../wiki/v1-DynamicsWebApi)

___

### retrieve

▸ **retrieve**<`T`\>(`key`, `collection`, `select?`, `expand?`): `Promise`<`T`\>

Sends an asynchronous request to retrieve a record.

**`Deprecated`**

Please use "retrieveRequest". It will be easier to fix breaking changes once v2 is realeased.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `key` | `string` | A String representing the GUID value or Alternate Key(s) for the record to retrieve. |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |
| `expand?` | [`Expand`](../wiki/v1-DynamicsWebApi.Expand)[] | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

#### Returns

`Promise`<`T`\>

___

### retrieveAll

▸ **retrieveAll**<`T`\>(`collection`, `select?`, `filter?`): `Promise`<[`AllResponse`](../wiki/v1-DynamicsWebApi.AllResponse)<`T`\>\>

Sends an asynchronous request to retrieve all records.

**`Deprecated`**

Please use "retrieveAllRequest". It will be easier to fix breaking changes once v2 is realeased.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. |

#### Returns

`Promise`<[`AllResponse`](../wiki/v1-DynamicsWebApi.AllResponse)<`T`\>\>

___

### retrieveAllRequest

▸ **retrieveAllRequest**<`T`\>(`request`): `Promise`<[`AllResponse`](../wiki/v1-DynamicsWebApi.AllResponse)<`T`\>\>

Sends an asynchronous request to retrieve all records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveMultipleRequest`](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`AllResponse`](../wiki/v1-DynamicsWebApi.AllResponse)<`T`\>\>

___

### retrieveAttribute

▸ **retrieveAttribute**<`T`\>(`entityKey`, `attributeKey`, `attributeType?`, `select?`, `expand?`): `Promise`<`T`\>

Sends an asynchronous request to retrieve a specific attribute metadata for a specified entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityKey` | `string` | The Entity MetadataId or Alternate Key (such as LogicalName). |
| `attributeKey` | `string` | The Attribute Metadata id. |
| `attributeType?` | `string` | Use this parameter to cast the Attribute to a specific type. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `expand?` | [`Expand`](../wiki/v1-DynamicsWebApi.Expand)[] | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

#### Returns

`Promise`<`T`\>

___

### retrieveAttributes

▸ **retrieveAttributes**<`T`\>(`entityKey`, `attributeType?`, `select?`, `filter?`, `expand?`): `Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve attribute metadata for a specified entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityKey` | `string` | The Entity MetadataId or Alternate Key (such as LogicalName). |
| `attributeType?` | `string` | Use this parameter to cast the Attributes to a specific type. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which attribute definitions will be returned. |
| `expand?` | [`Expand`](../wiki/v1-DynamicsWebApi.Expand)[] | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

___

### retrieveEntities

▸ **retrieveEntities**<`T`\>(`select?`, `filter?`): `Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve entity definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which entity definitions will be returned. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

___

### retrieveEntity

▸ **retrieveEntity**<`T`\>(`entityKey`, `select?`, `expand?`): `Promise`<`T`\>

Sends an asynchronous request to retrieve a specific entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityKey` | `string` | The Entity MetadataId or Alternate Key (such as LogicalName). |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `expand?` | [`Expand`](../wiki/v1-DynamicsWebApi.Expand)[] | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

#### Returns

`Promise`<`T`\>

___

### retrieveGlobalOptionSet

▸ **retrieveGlobalOptionSet**<`T`\>(`globalOptionSetKey`, `castType?`, `select?`): `Promise`<`T`\>

Sends an asynchronous request to retrieve Global Option Set definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `globalOptionSetKey` | `string` | The Global Option Set MetadataID or Alternate Key (such as Name). |
| `castType?` | `string` | Use this parameter to cast a Global Option Set to a specific type. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned |

#### Returns

`Promise`<`T`\>

___

### retrieveGlobalOptionSets

▸ **retrieveGlobalOptionSets**<`T`\>(`castType?`, `select?`): `Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve Global Option Set definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `castType?` | `string` | Use this parameter to cast a Global Option Set to a specific type. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

___

### retrieveMultiple

▸ **retrieveMultiple**<`T`\>(`collection`, `select?`, `filter?`, `oDataLink?`): `Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve records.

**`Deprecated`**

Please use "retrieveMultipleRequest". It will be easier to fix breaking changes once v2 is realeased.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. |
| `oDataLink?` | `string` | Use this parameter to pass @odata.nextLink or @odata.deltaLink to return a necessary response. Pass null to retrieveMultipleOptions. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

___

### retrieveMultipleRequest

▸ **retrieveMultipleRequest**<`T`\>(`request`, `oDataLink?`): `Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveMultipleRequest`](../wiki/v1-DynamicsWebApi.RetrieveMultipleRequest) | An object that represents all possible options for a current request. |
| `oDataLink?` | `string` | Use this parameter to pass @odata.nextLink or @odata.deltaLink to return a necessary response. Pass null to retrieveMultipleOptions |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

___

### retrieveRelationship

▸ **retrieveRelationship**<`T`\>(`metadataId`, `relationshipType?`, `select?`): `Promise`<`T`\>

Sends an asynchronous request to retrieve a specific relationship definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `metadataId` | `string` | String representing the Metadata Id GUID. |
| `relationshipType?` | `string` | Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |

#### Returns

`Promise`<`T`\>

___

### retrieveRelationships

▸ **retrieveRelationships**<`T`\>(`relationshipType?`, `select?`, `filter?`): `Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve relationship definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `relationshipType?` | `string` | Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which relationships will be returned. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>\>

___

### retrieveRequest

▸ **retrieveRequest**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to retrieve a record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveRequest`](../wiki/v1-DynamicsWebApi.RetrieveRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

___

### setConfig

▸ **setConfig**(`config`): `void`

Sets DynamicsWebApi configuration parameters.

**`Example`**

```ts
dynamicsWebApi.setConfig({ webApiVersion: '9.1' });
```

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `config` | [`Config`](../wiki/v1-DynamicsWebApi.Config) | configuration object |

#### Returns

`void`

___

### startBatch

▸ **startBatch**(): `void`

Starts a batch request.

#### Returns

`void`

___

### update

▸ **update**<`T`\>(`key`, `collection`, `object`, `prefer?`, `select?`): `Promise`<`T`\>

Sends an asynchronous request to update a record.

**`Deprecated`**

Please use "updateRequest". It will be easier to fix breaking changes once v2 is realeased.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `key` | `string` | A String representing the GUID value or Alternate Key(s) for the record to update. |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `object` | `T` | A JavaScript object valid for update operations. |
| `prefer?` | `string` \| `string`[] | If set to "return=representation" the function will return an updated object |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |

#### Returns

`Promise`<`T`\>

___

### updateAttribute

▸ **updateAttribute**<`T`\>(`entityKey`, `attributeDefinition`, `attributeType?`, `mergeLabels?`): `Promise`<`T`\>

Sends an asynchronous request to update an attribute.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityKey` | `string` | The Entity MetadataId or Alternate Key (such as LogicalName). |
| `attributeDefinition` | `Object` | Object that describes the attribute. |
| `attributeType?` | `string` | Use this parameter to cast the Attribute to a specific type. |
| `mergeLabels?` | `boolean` | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

#### Returns

`Promise`<`T`\>

___

### updateEntity

▸ **updateEntity**<`T`\>(`entityDefinition`, `mergeLabels?`): `Promise`<`T`\>

Sends an asynchronous request to update an entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityDefinition` | `Object` | Entity Definition. |
| `mergeLabels?` | `boolean` | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

#### Returns

`Promise`<`T`\>

___

### updateGlobalOptionSet

▸ **updateGlobalOptionSet**<`T`\>(`globalOptionSetDefinition`, `mergeLabels?`): `Promise`<`T`\>

Sends an asynchronous request to update a Global Option Set.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `globalOptionSetDefinition` | `Object` | Global Option Set Definition. |
| `mergeLabels?` | `boolean` | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

#### Returns

`Promise`<`T`\>

___

### updateRelationship

▸ **updateRelationship**<`T`\>(`relationshipDefinition`, `relationshipType?`, `mergeLabels?`): `Promise`<`T`\>

Sends an asynchronous request to update a relationship definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `relationshipDefinition` | `Object` | Relationship Definition. |
| `relationshipType?` | `string` | Use this parameter to cast the Relationship to a specific type. |
| `mergeLabels?` | `boolean` | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

#### Returns

`Promise`<`T`\>

___

### updateRequest

▸ **updateRequest**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to update a record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpdateRequest`](../wiki/v1-DynamicsWebApi.UpdateRequest)<`T`\> | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

___

### updateSingleProperty

▸ **updateSingleProperty**<`T`\>(`key`, `collection`, `keyValuePair`, `prefer?`, `select?`): `Promise`<`T`\>

Sends an asynchronous request to update a single value in the record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `key` | `string` | A String representing the GUID value or Alternate Key(s) for the record to update. |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `keyValuePair` | `Object` | keyValuePair object with a logical name of the field as a key and a value to update with. Example: {subject: "Update Record"} |
| `prefer?` | `string` \| `string`[] | If set to "return=representation" the function will return an updated object |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |

#### Returns

`Promise`<`T`\>

___

### uploadFile

▸ **uploadFile**(`request`): `Promise`<`void`\>

Uploads a file to a file attribute

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UploadRequest`](../wiki/v1-DynamicsWebApi.UploadRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`void`\>

___

### upsert

▸ **upsert**<`T`\>(`key`, `collection`, `object`, `prefer?`, `select?`): `Promise`<`T`\>

Sends an asynchronous request to upsert a record.

**`Deprecated`**

Please use "upsertRequest". It will be easier to fix breaking changes once v2 is realeased.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `key` | `string` | A String representing the GUID value or Alternate Key(s) for the record to upsert. |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `object` | `T` | A JavaScript object valid for update operations. |
| `prefer?` | `string` \| `string`[] | If set to "return=representation" the function will return an updated object |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |

#### Returns

`Promise`<`T`\>

___

### upsertRequest

▸ **upsertRequest**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to upsert a record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpsertRequest`](../wiki/v1-DynamicsWebApi.UpsertRequest)<`T`\> | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>
