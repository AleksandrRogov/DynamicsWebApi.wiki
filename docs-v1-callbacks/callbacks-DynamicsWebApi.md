# Class: DynamicsWebApi

**`Deprecated`**

Please use DynamicsWebApi with Promises. Will be fully removed in v2.

## Table of contents

### Constructors

- [constructor](../wiki/callbacks-DynamicsWebApi#constructor)

### Properties

- [Utility](../wiki/callbacks-DynamicsWebApi#utility)
- [utility](../wiki/callbacks-DynamicsWebApi#utility-1)

### Methods

- [associate](../wiki/callbacks-DynamicsWebApi#associate)
- [associateSingleValued](../wiki/callbacks-DynamicsWebApi#associatesinglevalued)
- [count](../wiki/callbacks-DynamicsWebApi#count)
- [countAll](../wiki/callbacks-DynamicsWebApi#countall)
- [create](../wiki/callbacks-DynamicsWebApi#create)
- [createAttribute](../wiki/callbacks-DynamicsWebApi#createattribute)
- [createEntity](../wiki/callbacks-DynamicsWebApi#createentity)
- [createGlobalOptionSet](../wiki/callbacks-DynamicsWebApi#createglobaloptionset)
- [createRelationship](../wiki/callbacks-DynamicsWebApi#createrelationship)
- [createRequest](../wiki/callbacks-DynamicsWebApi#createrequest)
- [deleteGlobalOptionSet](../wiki/callbacks-DynamicsWebApi#deleteglobaloptionset)
- [deleteRecord](../wiki/callbacks-DynamicsWebApi#deleterecord)
- [deleteRelationship](../wiki/callbacks-DynamicsWebApi#deleterelationship)
- [deleteRequest](../wiki/callbacks-DynamicsWebApi#deleterequest)
- [disassociate](../wiki/callbacks-DynamicsWebApi#disassociate)
- [disassociateSingleValued](../wiki/callbacks-DynamicsWebApi#disassociatesinglevalued)
- [downloadFile](../wiki/callbacks-DynamicsWebApi#downloadfile)
- [executeBatch](../wiki/callbacks-DynamicsWebApi#executebatch)
- [executeBoundAction](../wiki/callbacks-DynamicsWebApi#executeboundaction)
- [executeBoundFunction](../wiki/callbacks-DynamicsWebApi#executeboundfunction)
- [executeFetchXml](../wiki/callbacks-DynamicsWebApi#executefetchxml)
- [executeFetchXmlAll](../wiki/callbacks-DynamicsWebApi#executefetchxmlall)
- [executeUnboundAction](../wiki/callbacks-DynamicsWebApi#executeunboundaction)
- [executeUnboundFunction](../wiki/callbacks-DynamicsWebApi#executeunboundfunction)
- [fetch](../wiki/callbacks-DynamicsWebApi#fetch)
- [fetchAll](../wiki/callbacks-DynamicsWebApi#fetchall)
- [initializeInstance](../wiki/callbacks-DynamicsWebApi#initializeinstance)
- [retrieve](../wiki/callbacks-DynamicsWebApi#retrieve)
- [retrieveAll](../wiki/callbacks-DynamicsWebApi#retrieveall)
- [retrieveAllRequest](../wiki/callbacks-DynamicsWebApi#retrieveallrequest)
- [retrieveAttribute](../wiki/callbacks-DynamicsWebApi#retrieveattribute)
- [retrieveAttributes](../wiki/callbacks-DynamicsWebApi#retrieveattributes)
- [retrieveEntities](../wiki/callbacks-DynamicsWebApi#retrieveentities)
- [retrieveEntity](../wiki/callbacks-DynamicsWebApi#retrieveentity)
- [retrieveGlobalOptionSet](../wiki/callbacks-DynamicsWebApi#retrieveglobaloptionset)
- [retrieveGlobalOptionSets](../wiki/callbacks-DynamicsWebApi#retrieveglobaloptionsets)
- [retrieveMultiple](../wiki/callbacks-DynamicsWebApi#retrievemultiple)
- [retrieveMultipleRequest](../wiki/callbacks-DynamicsWebApi#retrievemultiplerequest)
- [retrieveRelationship](../wiki/callbacks-DynamicsWebApi#retrieverelationship)
- [retrieveRelationships](../wiki/callbacks-DynamicsWebApi#retrieverelationships)
- [retrieveRequest](../wiki/callbacks-DynamicsWebApi#retrieverequest)
- [setConfig](../wiki/callbacks-DynamicsWebApi#setconfig)
- [startBatch](../wiki/callbacks-DynamicsWebApi#startbatch)
- [update](../wiki/callbacks-DynamicsWebApi#update)
- [updateAttribute](../wiki/callbacks-DynamicsWebApi#updateattribute)
- [updateEntity](../wiki/callbacks-DynamicsWebApi#updateentity)
- [updateGlobalOptionSet](../wiki/callbacks-DynamicsWebApi#updateglobaloptionset)
- [updateRelationship](../wiki/callbacks-DynamicsWebApi#updaterelationship)
- [updateRequest](../wiki/callbacks-DynamicsWebApi#updaterequest)
- [updateSingleProperty](../wiki/callbacks-DynamicsWebApi#updatesingleproperty)
- [uploadFile](../wiki/callbacks-DynamicsWebApi#uploadfile)
- [upsert](../wiki/callbacks-DynamicsWebApi#upsert)
- [upsertRequest](../wiki/callbacks-DynamicsWebApi#upsertrequest)

## Constructors

### constructor

• **new DynamicsWebApi**(`config?`)

DynamicsWebApi constructor

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `config?` | [`Config`](../wiki/callbacks-DynamicsWebApi.Config) | DynamicsWebApi configuration |

## Properties

### Utility

• **Utility**: [`Utility`](../wiki/callbacks-DynamicsWebApi.Utility)

Utility functions

___

### utility

• **utility**: [`Utility`](../wiki/callbacks-DynamicsWebApi.Utility)

Utility functions

**`Deprecated`**

please use dynamicsWebApi.Utility instead

## Methods

### associate

▸ **associate**(`collection`, `primaryKey`, `relationshipName`, `relatedCollection`, `relatedKey`, `successCallback?`, `errorCallback?`, `impersonateUserId?`): `void`

Associate for a collection-valued navigation property. (1:N or N:N)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | Primary Entity Collection name or Entity Name. |
| `primaryKey` | `string` | Primary entity record id. |
| `relationshipName` | `string` | Relationship name. |
| `relatedCollection` | `string` | Related Entity Collection name or Entity Name. |
| `relatedKey` | `string` | Related entity record id. |
| `successCallback?` | `Function` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### associateSingleValued

▸ **associateSingleValued**(`collection`, `key`, `singleValuedNavigationPropertyName`, `relatedCollection`, `relatedKey`, `successCallback?`, `errorCallback?`, `impersonateUserId?`): `void`

Associate for a single-valued navigation property. (1:N)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `key` | `string` | Entity record Id that contains an attribute. |
| `singleValuedNavigationPropertyName` | `string` | Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| `relatedCollection` | `string` | Related collection name that the lookup (attribute) points to. |
| `relatedKey` | `string` | Related entity record id that needs to be associated. |
| `successCallback?` | `Function` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### count

▸ **count**(`collection`, `successCallback?`, `errorCallback?`, `filter?`): `void`

Sends an asynchronous request to count records. IMPORTANT! The count value does not represent the total number of entities in the system. It is limited by the maximum number of entities that can be returned. Returns: Number

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `successCallback?` | (`result`: `number`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. |

#### Returns

`void`

___

### countAll

▸ **countAll**(`collection`, `successCallback`, `errorCallback?`, `filter?`, `select?`): `void`

Sends an asynchronous request to count records. Returns: Number

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `successCallback` | (`result`: `number`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |

#### Returns

`void`

___

### create

▸ **create**<`T`\>(`object`, `collection`, `successCallback?`, `errorCallback?`, `prefer?`, `select?`): `void`

Sends an asynchronous request to create a new record.

**`Example`**

```ts
var lead = {
   subject: "Test WebAPI",
   firstname: "Test",
   lastname: "WebAPI",
   jobtitle: "Title"
};

dynamicsWebApi.create(lead, "leads", function (id) {
}, function (error) {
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
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `prefer?` | `string` \| `string`[] | Sets a Prefer header value. For example: ['retrun=representation', 'odata.include-annotations="*"']. |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |

#### Returns

`void`

___

### createAttribute

▸ **createAttribute**<`T`\>(`entityKey`, `attributeDefinition`, `successCallback?`, `errorCallback?`): `void`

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
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### createEntity

▸ **createEntity**<`T`\>(`entityDefinition`, `successCallback?`, `errorCallback?`): `void`

Sends an asynchronous request to create an entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityDefinition` | `Object` | Entity Definition. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### createGlobalOptionSet

▸ **createGlobalOptionSet**<`T`\>(`globalOptionSetDefinition`, `successCallback?`, `errorCallback?`): `void`

Sends an asynchronous request to create a Global Option Set definition

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `globalOptionSetDefinition` | `Object` | Global Option Set Definition. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### createRelationship

▸ **createRelationship**<`T`\>(`relationshipDefinition`, `successCallback?`, `errorCallback?`): `void`

Sends an asynchronous request to create a relationship definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `relationshipDefinition` | `Object` | Relationship Definition. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### createRequest

▸ **createRequest**<`T`\>(`request`, `successCallback?`, `errorCallback?`): `void`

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

dynamicsWebApi.createRequest(request, function (response) {
}, function (error) {
});
```

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`CreateRequest`](../wiki/callbacks-DynamicsWebApi.CreateRequest)<`T`\> | An object that represents all possible options for a current request. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### deleteGlobalOptionSet

▸ **deleteGlobalOptionSet**(`globalOptionSetKey`, `successCallback?`, `errorCallback?`): `void`

Sends an asynchronous request to delete a Global Option Set.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `globalOptionSetKey` | `string` | A String representing the GUID value or Alternate Key (such as Name). |
| `successCallback?` | `Function` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### deleteRecord

▸ **deleteRecord**(`key`, `collection`, `successCallback?`, `errorCallback?`, `propertyName?`): `void`

Sends an asynchronous request to delete a record.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `key` | `string` | A String representing the GUID value or Alternate Key(s) for the record to delete. |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `successCallback?` | `Function` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `propertyName?` | `string` | The name of the property which needs to be emptied. Instead of removing a whole record only the specified property will be cleared. |

#### Returns

`void`

___

### deleteRelationship

▸ **deleteRelationship**(`metadataId`, `successCallback?`, `errorCallback?`): `void`

Sends an asynchronous request to delete a relationship definition.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `metadataId` | `string` | A String representing the GUID value. |
| `successCallback?` | `Function` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### deleteRequest

▸ **deleteRequest**(`request`, `successCallback?`, `errorCallback?`): `void`

Sends an asynchronous request to delete a record.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DeleteRequest`](../wiki/callbacks-DynamicsWebApi.DeleteRequest) | An object that represents all possible options for a current request. |
| `successCallback?` | `Function` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### disassociate

▸ **disassociate**(`collection`, `primaryKey`, `relationshipName`, `relatedKey`, `successCallback?`, `errorCallback?`, `impersonateUserId?`): `void`

Disassociate for a collection-valued navigation property.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | Primary Entity Collection name or Entity Name. |
| `primaryKey` | `string` | Primary entity record id. |
| `relationshipName` | `string` | Relationship name. |
| `relatedKey` | `string` | Related entity record id. |
| `successCallback?` | `Function` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### disassociateSingleValued

▸ **disassociateSingleValued**(`collection`, `key`, `singleValuedNavigationPropertyName`, `successCallback?`, `errorCallback?`, `impersonateUserId?`): `void`

Removes a reference to an entity for a single-valued navigation property. (1:N)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `key` | `string` | Entity record Id that contains an attribute. |
| `singleValuedNavigationPropertyName` | `string` | Single-valued navigation property name (usually it's a Schema Name of the lookup attribute). |
| `successCallback?` | `Function` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### downloadFile

▸ **downloadFile**(`request`, `successCallback`, `errorCallback`): `void`

Downloads a file from a file attribute

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DownloadRequest`](../wiki/callbacks-DynamicsWebApi.DownloadRequest) | An object that represents all possible options for a current request. |
| `successCallback` | (`result`: [`DownloadResponse`](../wiki/callbacks-DynamicsWebApi.DownloadResponse)) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### executeBatch

▸ **executeBatch**(`successCallback`, `errorCallback`, `request?`): `void`

Executes a batch request. Please call DynamicsWebApi.startBatch() first to start a batch request.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `successCallback` | `Function` | The function that will be passed through and be called by a successful response. |
| `errorCallback` | `Function` | The function that will be passed through and be called by a failed response. |
| `request?` | [`BatchRequest`](../wiki/callbacks-DynamicsWebApi.BatchRequest) |  |

#### Returns

`void`

___

### executeBoundAction

▸ **executeBoundAction**<`T`\>(`id`, `collection`, `actionName`, `requestObject`, `successCallback?`, `errorCallback?`, `impersonateUserId?`): `void`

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
| `requestObject` | `Object` | Action request body object. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### executeBoundFunction

▸ **executeBoundFunction**<`T`\>(`id`, `collection`, `functionName`, `successCallback?`, `errorCallback?`, `parameters?`, `impersonateUserId?`): `void`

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
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `parameters?` | `Object` | Function's input parameters. Example: { param1: "test", param2: 3 }. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### executeFetchXml

▸ **executeFetchXml**<`T`\>(`collection`, `fetchXml`, `successCallback?`, `errorCallback?`, `includeAnnotations?`, `pageNumber?`, `pagingCookie?`, `impersonateUserId?`): `void`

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
| `successCallback?` | (`result`: [`FetchXmlResponse`](../wiki/callbacks-DynamicsWebApi.FetchXmlResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `includeAnnotations?` | `string` | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `pageNumber?` | `number` | Page number. |
| `pagingCookie?` | `string` | Paging cookie. For retrieving the first page, pagingCookie should be null. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### executeFetchXmlAll

▸ **executeFetchXmlAll**<`T`\>(`collection`, `fetchXml`, `successCallback`, `errorCallback`, `includeAnnotations?`, `impersonateUserId?`): `void`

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
| `successCallback` | (`result`: [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.MultipleResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `includeAnnotations?` | `string` | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### executeUnboundAction

▸ **executeUnboundAction**<`T`\>(`actionName`, `requestObject`, `successCallback?`, `errorCallback?`, `impersonateUserId?`): `void`

Executes an unbound Web API action (not bound to a particular entity record)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `actionName` | `string` | The name of the Web API action. |
| `requestObject` | `Object` | Action request body object. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### executeUnboundFunction

▸ **executeUnboundFunction**<`T`\>(`functionName`, `successCallback?`, `errorCallback?`, `parameters?`, `impersonateUserId?`): `void`

Executes an unbound function (not bound to a particular entity record)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `functionName` | `string` | The name of the function. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `parameters?` | `Object` | Function's input parameters. Example: { param1: "test", param2: 3 }. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### fetch

▸ **fetch**<`T`\>(`collection`, `fetchXml`, `successCallback?`, `errorCallback?`, `includeAnnotations?`, `pageNumber?`, `pagingCookie?`, `impersonateUserId?`): `void`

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
| `successCallback?` | (`result`: [`FetchXmlResponse`](../wiki/callbacks-DynamicsWebApi.FetchXmlResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `includeAnnotations?` | `string` | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `pageNumber?` | `number` | Page number. |
| `pagingCookie?` | `string` | Paging cookie. For retrieving the first page, pagingCookie should be null. |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### fetchAll

▸ **fetchAll**<`T`\>(`collection`, `fetchXml`, `successCallback`, `errorCallback`, `includeAnnotations?`, `impersonateUserId?`): `void`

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
| `successCallback` | (`result`: [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.MultipleResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `includeAnnotations?` | `string` | Use this parameter to include annotations to a result. For example: * or Microsoft.Dynamics.CRM.fetchxmlpagingcookie |
| `impersonateUserId?` | `string` | A String representing the GUID value for the Dynamics 365 system user id. Impersonates the user. |

#### Returns

`void`

___

### initializeInstance

▸ **initializeInstance**(`config?`): [`DynamicsWebApi`](../wiki/callbacks-DynamicsWebApi)

Creates a new instance of DynamicsWebApi

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `config?` | [`Config`](../wiki/callbacks-DynamicsWebApi.Config) | configuration object. |

#### Returns

[`DynamicsWebApi`](../wiki/callbacks-DynamicsWebApi)

___

### retrieve

▸ **retrieve**<`T`\>(`key`, `collection`, `successCallback?`, `errorCallback?`, `select?`, `expand?`): `void`

Sends an asynchronous request to retrieve a record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `key` | `string` | A String representing the GUID value or Alternate Key(s) for the record to retrieve. |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |
| `expand?` | [`Expand`](../wiki/callbacks-DynamicsWebApi.Expand)[] | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

#### Returns

`void`

___

### retrieveAll

▸ **retrieveAll**<`T`\>(`collection`, `successCallback`, `errorCallback`, `select?`, `filter?`): `void`

Sends an asynchronous request to retrieve all records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `successCallback` | (`result`: [`AllResponse`](../wiki/callbacks-DynamicsWebApi.AllResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. |

#### Returns

`void`

___

### retrieveAllRequest

▸ **retrieveAllRequest**<`T`\>(`request`, `successCallback`, `errorCallback`): `void`

Sends an asynchronous request to retrieve all records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveMultipleRequest`](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest) | An object that represents all possible options for a current request. |
| `successCallback` | (`result`: [`AllResponse`](../wiki/callbacks-DynamicsWebApi.AllResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### retrieveAttribute

▸ **retrieveAttribute**<`T`\>(`entityKey`, `attributeKey`, `successCallback?`, `errorCallback?`, `attributeType?`, `select?`, `expand?`): `void`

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
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `attributeType?` | `string` | Use this parameter to cast the Attribute to a specific type. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `expand?` | [`Expand`](../wiki/callbacks-DynamicsWebApi.Expand)[] | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

#### Returns

`void`

___

### retrieveAttributes

▸ **retrieveAttributes**<`T`\>(`entityKey`, `successCallback?`, `errorCallback?`, `attributeType?`, `select?`, `filter?`, `expand?`): `void`

Sends an asynchronous request to retrieve attribute metadata for a specified entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityKey` | `string` | The Entity MetadataId or Alternate Key (such as LogicalName). |
| `successCallback?` | (`result`: [`RetrieveMultipleResponse`](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `attributeType?` | `string` | Use this parameter to cast the Attributes to a specific type. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which attribute definitions will be returned. |
| `expand?` | [`Expand`](../wiki/callbacks-DynamicsWebApi.Expand)[] | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

#### Returns

`void`

___

### retrieveEntities

▸ **retrieveEntities**<`T`\>(`successCallback?`, `errorCallback?`, `select?`, `filter?`): `void`

Sends an asynchronous request to retrieve entity definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `successCallback?` | (`result`: [`RetrieveMultipleResponse`](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which entity definitions will be returned. |

#### Returns

`void`

___

### retrieveEntity

▸ **retrieveEntity**<`T`\>(`entityKey`, `successCallback?`, `errorCallback?`, `select?`, `expand?`): `void`

Sends an asynchronous request to retrieve a specific entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityKey` | `string` | The Entity MetadataId or Alternate Key (such as LogicalName). |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `expand?` | [`Expand`](../wiki/callbacks-DynamicsWebApi.Expand)[] | A String or Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |

#### Returns

`void`

___

### retrieveGlobalOptionSet

▸ **retrieveGlobalOptionSet**<`T`\>(`globalOptionSetKey`, `successCallback?`, `errorCallback?`, `castType?`, `select?`): `void`

Sends an asynchronous request to retrieve Global Option Set definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `globalOptionSetKey` | `string` | The Global Option Set MetadataID or Alternate Key (such as Name). |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `castType?` | `string` | Use this parameter to cast a Global Option Set to a specific type. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned |

#### Returns

`void`

___

### retrieveGlobalOptionSets

▸ **retrieveGlobalOptionSets**<`T`\>(`successCallback?`, `errorCallback?`, `castType?`, `select?`): `void`

Sends an asynchronous request to retrieve Global Option Set definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `successCallback?` | (`result`: [`RetrieveMultipleResponse`](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `castType?` | `string` | Use this parameter to cast a Global Option Set to a specific type. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned |

#### Returns

`void`

___

### retrieveMultiple

▸ **retrieveMultiple**<`T`\>(`collection`, `successCallback?`, `errorCallback?`, `select?`, `filter?`, `oDataLink?`): `void`

Sends an asynchronous request to retrieve records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `successCallback?` | (`result`: [`RetrieveMultipleResponse`](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. |
| `oDataLink?` | `string` | Use this parameter to pass @odata.nextLink or @odata.deltaLink to return a necessary response. Pass null to retrieveMultipleOptions. |

#### Returns

`void`

___

### retrieveMultipleRequest

▸ **retrieveMultipleRequest**<`T`\>(`request`, `successCallback?`, `errorCallback?`, `oDataLink?`): `void`

Sends an asynchronous request to retrieve records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveMultipleRequest`](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleRequest) | An object that represents all possible options for a current request. |
| `successCallback?` | (`result`: [`RetrieveMultipleResponse`](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `oDataLink?` | `string` | Use this parameter to pass @odata.nextLink or @odata.deltaLink to return a necessary response. Pass null to retrieveMultipleOptions. |

#### Returns

`void`

___

### retrieveRelationship

▸ **retrieveRelationship**<`T`\>(`metadataId`, `successCallback?`, `errorCallback?`, `relationshipType?`, `select?`): `void`

Sends an asynchronous request to retrieve a specific relationship definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `metadataId` | `string` | String representing the Metadata Id GUID. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `relationshipType?` | `string` | Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |

#### Returns

`void`

___

### retrieveRelationships

▸ **retrieveRelationships**<`T`\>(`successCallback?`, `errorCallback?`, `relationshipType?`, `select?`, `filter?`): `void`

Sends an asynchronous request to retrieve relationship definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `successCallback?` | (`result`: [`RetrieveMultipleResponse`](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse)<`T`\>) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `relationshipType?` | `string` | Use this parameter to cast a Relationship to a specific type: 1:M or M:M. |
| `select?` | `string`[] | Use the $select system query option to limit the properties returned. |
| `filter?` | `string` | Use the $filter system query option to set criteria for which relationships will be returned. |

#### Returns

`void`

___

### retrieveRequest

▸ **retrieveRequest**<`T`\>(`request`, `successCallback?`, `errorCallback?`): `void`

Sends an asynchronous request to retrieve a record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveRequest`](../wiki/callbacks-DynamicsWebApi.RetrieveRequest) | An object that represents all possible options for a current request. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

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
| `config` | [`Config`](../wiki/callbacks-DynamicsWebApi.Config) | configuration object |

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

▸ **update**<`T`\>(`key`, `collection`, `object`, `successCallback?`, `errorCallback?`, `prefer?`, `select?`): `void`

Sends an asynchronous request to update a record.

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
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `prefer?` | `string` \| `string`[] | If set to "return=representation" the function will return an updated object |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |

#### Returns

`void`

___

### updateAttribute

▸ **updateAttribute**<`T`\>(`entityKey`, `attributeDefinition`, `successCallback?`, `errorCallback?`, `attributeType?`, `mergeLabels?`): `void`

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
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `attributeType?` | `string` | Use this parameter to cast the Attribute to a specific type. |
| `mergeLabels?` | `boolean` | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

#### Returns

`void`

___

### updateEntity

▸ **updateEntity**<`T`\>(`entityDefinition`, `successCallback?`, `errorCallback?`, `mergeLabels?`): `void`

Sends an asynchronous request to update an entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `entityDefinition` | `Object` | Entity Definition. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `mergeLabels?` | `boolean` | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

#### Returns

`void`

___

### updateGlobalOptionSet

▸ **updateGlobalOptionSet**<`T`\>(`globalOptionSetDefinition`, `successCallback?`, `errorCallback?`, `mergeLabels?`): `void`

Sends an asynchronous request to update a Global Option Set.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `globalOptionSetDefinition` | `Object` | Global Option Set Definition. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `mergeLabels?` | `boolean` | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

#### Returns

`void`

___

### updateRelationship

▸ **updateRelationship**<`T`\>(`relationshipDefinition`, `successCallback?`, `errorCallback?`, `relationshipType?`, `mergeLabels?`): `void`

Sends an asynchronous request to update a relationship definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `relationshipDefinition` | `Object` | Relationship Definition. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `relationshipType?` | `string` | Use this parameter to cast the Relationship to a specific type. |
| `mergeLabels?` | `boolean` | Sets MSCRM.MergeLabels header that controls whether to overwrite the existing labels or merge your new label with any existing language labels. Default value is false. |

#### Returns

`void`

___

### updateRequest

▸ **updateRequest**<`T`\>(`request`, `successCallback?`, `errorCallback?`): `void`

Sends an asynchronous request to update a record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpdateRequest`](../wiki/callbacks-DynamicsWebApi.UpdateRequest)<`T`\> | An object that represents all possible options for a current request. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### updateSingleProperty

▸ **updateSingleProperty**(`key`, `collection`, `keyValuePair`, `successCallback?`, `errorCallback?`, `prefer?`, `select?`): `void`

Sends an asynchronous request to update a single value in the record.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `key` | `string` | A String representing the GUID value or Alternate Key(s) for the record to update. |
| `collection` | `string` | The name of the Entity Collection or Entity Logical name. |
| `keyValuePair` | `Object` | keyValuePair object with a logical name of the field as a key and a value to update with. Example: {subject: "Update Record"} |
| `successCallback?` | `Function` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `prefer?` | `string` \| `string`[] | If set to "return=representation" the function will return an updated object |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |

#### Returns

`void`

___

### uploadFile

▸ **uploadFile**(`request`, `successCallback`, `errorCallback`): `void`

Uploads a file to a file attribute

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UploadRequest`](../wiki/callbacks-DynamicsWebApi.UploadRequest) | An object that represents all possible options for a current request. |
| `successCallback` | () => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`

___

### upsert

▸ **upsert**<`T`\>(`key`, `collection`, `object`, `successCallback?`, `errorCallback?`, `prefer?`, `select?`): `void`

Sends an asynchronous request to upsert a record.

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
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |
| `prefer?` | `string` \| `string`[] | If set to "return=representation" the function will return an updated object |
| `select?` | `string`[] | An Array representing the $select Query Option to control which attributes will be returned. |

#### Returns

`void`

___

### upsertRequest

▸ **upsertRequest**<`T`\>(`request`, `successCallback?`, `errorCallback?`): `void`

Sends an asynchronous request to upsert a record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpsertRequest`](../wiki/callbacks-DynamicsWebApi.UpsertRequest)<`T`\> | An object that represents all possible options for a current request. |
| `successCallback?` | (`result`: `T`) => `void` | The function that will be passed through and be called by a successful response. |
| `errorCallback?` | (`error`: [`RequestError`](../wiki/callbacks-DynamicsWebApi.RequestError)) => `void` | The function that will be passed through and be called by a failed response. |

#### Returns

`void`
