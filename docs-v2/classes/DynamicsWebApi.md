[dynamics-web-api](../v2-dynamics-web-api.md) / DynamicsWebApi

# Class: DynamicsWebApi

Microsoft Dynamics CRM Web API helper library written in JavaScript.
It is compatible with: Dynamics 365 (online), Dynamics 365 (on-premise), Dynamics CRM 2016, Dynamics CRM Online.

## Table of contents

### Constructors

- [constructor](DynamicsWebApi.md#constructor)

### Properties

- [Utility](DynamicsWebApi.md#utility)
- [autocomplete](DynamicsWebApi.md#autocomplete)
- [callAction](DynamicsWebApi.md#callaction)
- [callFunction](DynamicsWebApi.md#callfunction)
- [search](DynamicsWebApi.md#search)
- [suggest](DynamicsWebApi.md#suggest)

### Methods

- [associate](DynamicsWebApi.md#associate)
- [associateSingleValued](DynamicsWebApi.md#associatesinglevalued)
- [count](DynamicsWebApi.md#count)
- [countAll](DynamicsWebApi.md#countall)
- [create](DynamicsWebApi.md#create)
- [createAttribute](DynamicsWebApi.md#createattribute)
- [createEntity](DynamicsWebApi.md#createentity)
- [createGlobalOptionSet](DynamicsWebApi.md#createglobaloptionset)
- [createRelationship](DynamicsWebApi.md#createrelationship)
- [deleteGlobalOptionSet](DynamicsWebApi.md#deleteglobaloptionset)
- [deleteRecord](DynamicsWebApi.md#deleterecord)
- [deleteRelationship](DynamicsWebApi.md#deleterelationship)
- [disassociate](DynamicsWebApi.md#disassociate)
- [disassociateSingleValued](DynamicsWebApi.md#disassociatesinglevalued)
- [downloadFile](DynamicsWebApi.md#downloadfile)
- [executeBatch](DynamicsWebApi.md#executebatch)
- [fetch](DynamicsWebApi.md#fetch)
- [fetchAll](DynamicsWebApi.md#fetchall)
- [initializeInstance](DynamicsWebApi.md#initializeinstance)
- [retrieve](DynamicsWebApi.md#retrieve)
- [retrieveAll](DynamicsWebApi.md#retrieveall)
- [retrieveAttribute](DynamicsWebApi.md#retrieveattribute)
- [retrieveAttributes](DynamicsWebApi.md#retrieveattributes)
- [retrieveCsdlMetadata](DynamicsWebApi.md#retrievecsdlmetadata)
- [retrieveEntities](DynamicsWebApi.md#retrieveentities)
- [retrieveEntity](DynamicsWebApi.md#retrieveentity)
- [retrieveGlobalOptionSet](DynamicsWebApi.md#retrieveglobaloptionset)
- [retrieveGlobalOptionSets](DynamicsWebApi.md#retrieveglobaloptionsets)
- [retrieveMultiple](DynamicsWebApi.md#retrievemultiple)
- [retrieveRelationship](DynamicsWebApi.md#retrieverelationship)
- [retrieveRelationships](DynamicsWebApi.md#retrieverelationships)
- [setConfig](DynamicsWebApi.md#setconfig)
- [startBatch](DynamicsWebApi.md#startbatch)
- [update](DynamicsWebApi.md#update)
- [updateAttribute](DynamicsWebApi.md#updateattribute)
- [updateEntity](DynamicsWebApi.md#updateentity)
- [updateGlobalOptionSet](DynamicsWebApi.md#updateglobaloptionset)
- [updateRelationship](DynamicsWebApi.md#updaterelationship)
- [updateSingleProperty](DynamicsWebApi.md#updatesingleproperty)
- [uploadFile](DynamicsWebApi.md#uploadfile)
- [upsert](DynamicsWebApi.md#upsert)

## Constructors

### constructor

• **new DynamicsWebApi**(`config?`)

Initializes a new instance of DynamicsWebApi

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `config?` | [`Config`](../interfaces/Config.md) | Configuration object |

## Properties

### Utility

• **Utility**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `getCollectionName` | (`entityName`: `string`) => ``null`` \| `string` |

___

### autocomplete

• **autocomplete**: [`AutocompleteFunction`](../v2-dynamics-web-api.md#autocompletefunction)

Provides autocompletion of input as the user enters text into a form field.

**`Param`**

An object that represents all possible options for a current request.

___

### callAction

• **callAction**: [`CallAction`](../v2-dynamics-web-api.md#callaction)

Calls a Web API action

**`Param`**

An object that represents all possible options for a current request.

___

### callFunction

• **callFunction**: [`CallFunction`](../v2-dynamics-web-api.md#callfunction)

Calls a Web API function

**`Param`**

An object that represents all possible options for a current request.

___

### search

• **search**: [`SearchFunction`](../v2-dynamics-web-api.md#searchfunction)

Provides a search results page.

**`Param`**

An object that represents all possible options for a current request.

___

### suggest

• **suggest**: [`SuggestFunction`](../v2-dynamics-web-api.md#suggestfunction)

Provides suggestions as the user enters text into a form field.

**`Param`**

An object that represents all possible options for a current request.

## Methods

### associate

▸ **associate**(`request`): `Promise`<`void`\>

Associate for a collection-valued navigation property. (1:N or N:N)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`AssociateRequest`](../interfaces/AssociateRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`void`\>

D365 Web Api Response

___

### associateSingleValued

▸ **associateSingleValued**(`request`): `Promise`<`void`\>

Associate for a single-valued navigation property. (1:N)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`AssociateSingleValuedRequest`](../interfaces/AssociateSingleValuedRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`void`\>

D365 Web Api Response

___

### count

▸ **count**(`request`): `Promise`<`number`\>

Sends an asynchronous request to count records. IMPORTANT! The count value does not represent the total number of entities in the system. It is limited by the maximum number of entities that can be returned. Returns: Number

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`CountRequest`](../interfaces/CountRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`number`\>

D365 Web Api Response

___

### countAll

▸ **countAll**(`request`): `Promise`<`number`\>

Sends an asynchronous request to count records. Returns: Number

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`CountAllRequest`](../interfaces/CountAllRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`number`\>

D365 Web Api Response

___

### create

▸ **create**<`TData`\>(`request`): `Promise`<`TData`\>

Sends an asynchronous request to create a new record.

**`Example`**

```ts
const lead = {
   subject: "Test WebAPI",
   firstname: "Test",
   lastname: "WebAPI",
   jobtitle: "Title"
};

const request = {
   data: lead,
   collection: "leads",
   returnRepresentation: true
}

const response = await dynamicsWebApi.create(request);
```

#### Type parameters

| Name | Type |
| :------ | :------ |
| `TData` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`CreateRequest`](../interfaces/CreateRequest.md)<`TData`\> | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`TData`\>

D365 Web Api Response

___

### createAttribute

▸ **createAttribute**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to create an attribute.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`CreateAttributeRequest`](../interfaces/CreateAttributeRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### createEntity

▸ **createEntity**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to create an entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`CreateEntityRequest`](../interfaces/CreateEntityRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### createGlobalOptionSet

▸ **createGlobalOptionSet**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to create a Global Option Set definition

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`CreateGlobalOptionSetRequest`](../interfaces/CreateGlobalOptionSetRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### createRelationship

▸ **createRelationship**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to create a relationship definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`CreateRelationshipRequest`](../interfaces/CreateRelationshipRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### deleteGlobalOptionSet

▸ **deleteGlobalOptionSet**(`request`): `Promise`<`any`\>

Sends an asynchronous request to delete a Global Option Set.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DeleteGlobalOptionSetRequest`](../interfaces/DeleteGlobalOptionSetRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`any`\>

D365 Web Api Response

___

### deleteRecord

▸ **deleteRecord**(`request`): `Promise`<`any`\>

Sends an asynchronous request to delete a record.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DeleteRequest`](../interfaces/DeleteRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`any`\>

D365 Web Api Response

___

### deleteRelationship

▸ **deleteRelationship**(`request`): `Promise`<`any`\>

Sends an asynchronous request to delete a relationship definition.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DeleteRelationshipRequest`](../interfaces/DeleteRelationshipRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`any`\>

D365 Web Api Response

___

### disassociate

▸ **disassociate**(`request`): `Promise`<`void`\>

Disassociate for a collection-valued navigation property.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DisassociateRequest`](../interfaces/DisassociateRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`void`\>

D365 Web Api Response

___

### disassociateSingleValued

▸ **disassociateSingleValued**(`request`): `Promise`<`void`\>

Removes a reference to an entity for a single-valued navigation property. (1:N)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DisassociateSingleValuedRequest`](../interfaces/DisassociateSingleValuedRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`void`\>

D365 Web Api Response

___

### downloadFile

▸ **downloadFile**(`request`): `Promise`<[`DownloadResponse`](../interfaces/DownloadResponse.md)\>

Download a file from a File Attribute

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DownloadRequest`](../interfaces/DownloadRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`DownloadResponse`](../interfaces/DownloadResponse.md)\>

___

### executeBatch

▸ **executeBatch**(`request?`): `Promise`<`any`[]\>

Executes a batch request. Please call DynamicsWebApi.startBatch() first to start a batch request.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request?` | [`BatchRequest`](../interfaces/BatchRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`any`[]\>

D365 Web Api Response

___

### fetch

▸ **fetch**<`T`\>(`request`): `Promise`<[`FetchXmlResponse`](../interfaces/FetchXmlResponse.md)<`T`\>\>

Sends an asynchronous request to execute FetchXml to retrieve records. Returns: DWA.Types.FetchXmlResponse

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`FetchXmlRequest`](../interfaces/FetchXmlRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`FetchXmlResponse`](../interfaces/FetchXmlResponse.md)<`T`\>\>

D365 Web Api Response

___

### fetchAll

▸ **fetchAll**<`T`\>(`request`): `Promise`<[`FetchXmlResponse`](../interfaces/FetchXmlResponse.md)<`T`\>\>

Sends an asynchronous request to execute FetchXml to retrieve all records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`FetchAllRequest`](../interfaces/FetchAllRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`FetchXmlResponse`](../interfaces/FetchXmlResponse.md)<`T`\>\>

D365 Web Api Response

___

### initializeInstance

▸ **initializeInstance**(`config?`): [`DynamicsWebApi`](DynamicsWebApi.md)

Creates a new instance of DynamicsWebApi. If the config is not provided, it is copied from the current instance.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `config?` | [`Config`](../interfaces/Config.md) | configuration object. |

#### Returns

[`DynamicsWebApi`](DynamicsWebApi.md)

The new instance of a DynamicsWebApi

___

### retrieve

▸ **retrieve**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to retrieve a record.

**`Example`**

```ts
const request = {
   key: '7d577253-3ef0-4a0a-bb7f-8335c2596e70',
   collection: "leads",
   select: ["fullname", "subject"],
   ifnonematch: 'W/"468026"',
   includeAnnotations: "OData.Community.Display.V1.FormattedValue"
};

const response = await dynamicsWebApi.retrieve(request);
```

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveRequest`](../interfaces/RetrieveRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### retrieveAll

▸ **retrieveAll**<`T`\>(`request`): `Promise`<[`AllResponse`](../interfaces/AllResponse.md)<`T`\>\>

Sends an asynchronous request to retrieve all records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveMultipleRequest`](../interfaces/RetrieveMultipleRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`AllResponse`](../interfaces/AllResponse.md)<`T`\>\>

D365 Web Api Response

___

### retrieveAttribute

▸ **retrieveAttribute**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to retrieve a specific attribute metadata for a specified entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveAttributeRequest`](../interfaces/RetrieveAttributeRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### retrieveAttributes

▸ **retrieveAttributes**<`T`\>(`request`): `Promise`<[`RetrieveMultipleResponse`](../interfaces/RetrieveMultipleResponse.md)<`T`\>\>

Sends an asynchronous request to retrieve attribute metadata for a specified entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveAttributesRequest`](../interfaces/RetrieveAttributesRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../interfaces/RetrieveMultipleResponse.md)<`T`\>\>

D365 Web Api Response

___

### retrieveCsdlMetadata

▸ **retrieveCsdlMetadata**(`request?`): `Promise`<`string`\>

Retrieves CSDL Document Metadata

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request?` | [`CsdlMetadataRequest`](../interfaces/CsdlMetadataRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`string`\>

Unformatted and unparsed CSDL $metadata document.

___

### retrieveEntities

▸ **retrieveEntities**<`T`\>(`request?`): `Promise`<[`RetrieveMultipleResponse`](../interfaces/RetrieveMultipleResponse.md)<`T`\>\>

Sends an asynchronous request to retrieve entity definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request?` | [`RetrieveEntitiesRequest`](../interfaces/RetrieveEntitiesRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../interfaces/RetrieveMultipleResponse.md)<`T`\>\>

D365 Web Api Response

___

### retrieveEntity

▸ **retrieveEntity**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to retrieve a specific entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveEntityRequest`](../interfaces/RetrieveEntityRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### retrieveGlobalOptionSet

▸ **retrieveGlobalOptionSet**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to retrieve Global Option Set definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveGlobalOptionSetRequest`](../interfaces/RetrieveGlobalOptionSetRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### retrieveGlobalOptionSets

▸ **retrieveGlobalOptionSets**<`T`\>(`request?`): `Promise`<[`RetrieveMultipleResponse`](../interfaces/RetrieveMultipleResponse.md)<`T`\>\>

Sends an asynchronous request to retrieve Global Option Set definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request?` | [`RetrieveGlobalOptionSetsRequest`](../interfaces/RetrieveGlobalOptionSetsRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../interfaces/RetrieveMultipleResponse.md)<`T`\>\>

D365 Web Api Response

___

### retrieveMultiple

▸ **retrieveMultiple**<`T`\>(`request`, `nextPageLink?`): `Promise`<[`RetrieveMultipleResponse`](../interfaces/RetrieveMultipleResponse.md)<`T`\>\>

Sends an asynchronous request to retrieve records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveMultipleRequest`](../interfaces/RetrieveMultipleRequest.md) | An object that represents all possible options for a current request. |
| `nextPageLink?` | `string` | Use the value of the @odata.nextLink property with a new GET request to return the next page of data. Pass null to retrieveMultipleOptions. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../interfaces/RetrieveMultipleResponse.md)<`T`\>\>

D365 Web Api Response

___

### retrieveRelationship

▸ **retrieveRelationship**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to retrieve a specific relationship definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveRelationshipRequest`](../interfaces/RetrieveRelationshipRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### retrieveRelationships

▸ **retrieveRelationships**<`T`\>(`request?`): `Promise`<[`RetrieveMultipleResponse`](../interfaces/RetrieveMultipleResponse.md)<`T`\>\>

Sends an asynchronous request to retrieve relationship definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request?` | [`RetrieveRelationshipsRequest`](../interfaces/RetrieveRelationshipsRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../interfaces/RetrieveMultipleResponse.md)<`T`\>\>

D365 Web Api Response

___

### setConfig

▸ **setConfig**(`config`): `void`

Merges provided configuration properties with an existing one.

**`Example`**

```ts
dynamicsWebApi.setConfig({ serverUrl: 'https://contoso.api.crm.dynamics.com/' });
```

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `config` | [`Config`](../interfaces/Config.md) | Configuration |

#### Returns

`void`

___

### startBatch

▸ **startBatch**(): `void`

Starts/executes a batch request.

#### Returns

`void`

___

### update

▸ **update**<`TData`\>(`request`): `Promise`<`TData`\>

Sends an asynchronous request to update a record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `TData` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpdateRequest`](../interfaces/UpdateRequest.md)<`TData`\> | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`TData`\>

D365 Web Api Response

___

### updateAttribute

▸ **updateAttribute**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to update an attribute.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpdateAttributeRequest`](../interfaces/UpdateAttributeRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### updateEntity

▸ **updateEntity**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to update an entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpdateEntityRequest`](../interfaces/UpdateEntityRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### updateGlobalOptionSet

▸ **updateGlobalOptionSet**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to update a Global Option Set.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpdateGlobalOptionSetRequest`](../interfaces/UpdateGlobalOptionSetRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### updateRelationship

▸ **updateRelationship**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to update a relationship definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpdateRelationshipRequest`](../interfaces/UpdateRelationshipRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### updateSingleProperty

▸ **updateSingleProperty**<`T`\>(`request`): `Promise`<`T`\>

Sends an asynchronous request to update a single value in the record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpdateSinglePropertyRequest`](../interfaces/UpdateSinglePropertyRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### uploadFile

▸ **uploadFile**(`request`): `Promise`<`void`\>

Upload file to a File Attribute

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UploadRequest`](../interfaces/UploadRequest.md) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`void`\>

___

### upsert

▸ **upsert**<`TData`\>(`request`): `Promise`<`TData`\>

Sends an asynchronous request to upsert a record.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `TData` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UpsertRequest`](../interfaces/UpsertRequest.md)<`TData`\> | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`TData`\>

D365 Web Api Response
