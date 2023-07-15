# Class: DynamicsWebApi

Microsoft Dynamics CRM Web API helper library written in JavaScript.
It is compatible with: Dynamics 365 (online), Dynamics 365 (on-premise), Dynamics CRM 2016, Dynamics CRM Online.

## Table of contents

### Constructors

- [constructor](../wiki/DynamicsWebApi#constructor)

### Properties

- [Utility](../wiki/DynamicsWebApi#utility)
- [autocomplete](../wiki/DynamicsWebApi#autocomplete)
- [callAction](../wiki/DynamicsWebApi#callaction)
- [callFunction](../wiki/DynamicsWebApi#callfunction)
- [search](../wiki/DynamicsWebApi#search)
- [suggest](../wiki/DynamicsWebApi#suggest)

### Methods

- [associate](../wiki/DynamicsWebApi#associate)
- [associateSingleValued](../wiki/DynamicsWebApi#associatesinglevalued)
- [count](../wiki/DynamicsWebApi#count)
- [countAll](../wiki/DynamicsWebApi#countall)
- [create](../wiki/DynamicsWebApi#create)
- [createAttribute](../wiki/DynamicsWebApi#createattribute)
- [createEntity](../wiki/DynamicsWebApi#createentity)
- [createGlobalOptionSet](../wiki/DynamicsWebApi#createglobaloptionset)
- [createRelationship](../wiki/DynamicsWebApi#createrelationship)
- [deleteGlobalOptionSet](../wiki/DynamicsWebApi#deleteglobaloptionset)
- [deleteRecord](../wiki/DynamicsWebApi#deleterecord)
- [deleteRelationship](../wiki/DynamicsWebApi#deleterelationship)
- [disassociate](../wiki/DynamicsWebApi#disassociate)
- [disassociateSingleValued](../wiki/DynamicsWebApi#disassociatesinglevalued)
- [downloadFile](../wiki/DynamicsWebApi#downloadfile)
- [executeBatch](../wiki/DynamicsWebApi#executebatch)
- [fetch](../wiki/DynamicsWebApi#fetch)
- [fetchAll](../wiki/DynamicsWebApi#fetchall)
- [initializeInstance](../wiki/DynamicsWebApi#initializeinstance)
- [retrieve](../wiki/DynamicsWebApi#retrieve)
- [retrieveAll](../wiki/DynamicsWebApi#retrieveall)
- [retrieveAttribute](../wiki/DynamicsWebApi#retrieveattribute)
- [retrieveAttributes](../wiki/DynamicsWebApi#retrieveattributes)
- [retrieveCsdlMetadata](../wiki/DynamicsWebApi#retrievecsdlmetadata)
- [retrieveEntities](../wiki/DynamicsWebApi#retrieveentities)
- [retrieveEntity](../wiki/DynamicsWebApi#retrieveentity)
- [retrieveGlobalOptionSet](../wiki/DynamicsWebApi#retrieveglobaloptionset)
- [retrieveGlobalOptionSets](../wiki/DynamicsWebApi#retrieveglobaloptionsets)
- [retrieveMultiple](../wiki/DynamicsWebApi#retrievemultiple)
- [retrieveRelationship](../wiki/DynamicsWebApi#retrieverelationship)
- [retrieveRelationships](../wiki/DynamicsWebApi#retrieverelationships)
- [setConfig](../wiki/DynamicsWebApi#setconfig)
- [startBatch](../wiki/DynamicsWebApi#startbatch)
- [update](../wiki/DynamicsWebApi#update)
- [updateAttribute](../wiki/DynamicsWebApi#updateattribute)
- [updateEntity](../wiki/DynamicsWebApi#updateentity)
- [updateGlobalOptionSet](../wiki/DynamicsWebApi#updateglobaloptionset)
- [updateRelationship](../wiki/DynamicsWebApi#updaterelationship)
- [updateSingleProperty](../wiki/DynamicsWebApi#updatesingleproperty)
- [uploadFile](../wiki/DynamicsWebApi#uploadfile)
- [upsert](../wiki/DynamicsWebApi#upsert)

## Constructors

### constructor

• **new DynamicsWebApi**(`config?`)

Initializes a new instance of DynamicsWebApi

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `config?` | [`Config`](../wiki/Config) | Configuration object |

## Properties

### Utility

• **Utility**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `getCollectionName` | (`entityName`: `string`) => ``null`` \| `string` |

___

### autocomplete

• **autocomplete**: [`AutocompleteFunction`](../wiki/v2-Home#autocompletefunction)

Provides autocompletion of input as the user enters text into a form field.

**`Param`**

An object that represents all possible options for a current request.

___

### callAction

• **callAction**: [`CallAction`](../wiki/v2-Home#callaction)

Calls a Web API action

**`Param`**

An object that represents all possible options for a current request.

___

### callFunction

• **callFunction**: [`CallFunction`](../wiki/v2-Home#callfunction)

Calls a Web API function

**`Param`**

An object that represents all possible options for a current request.

___

### search

• **search**: [`SearchFunction`](../wiki/v2-Home#searchfunction)

Provides a search results page.

**`Param`**

An object that represents all possible options for a current request.

___

### suggest

• **suggest**: [`SuggestFunction`](../wiki/v2-Home#suggestfunction)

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
| `request` | [`AssociateRequest`](../wiki/AssociateRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`AssociateSingleValuedRequest`](../wiki/AssociateSingleValuedRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`CountRequest`](../wiki/CountRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`CountAllRequest`](../wiki/CountAllRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`CreateRequest`](../wiki/CreateRequest)<`TData`\> | An object that represents all possible options for a current request. |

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
| `request` | [`CreateAttributeRequest`](../wiki/CreateAttributeRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`CreateEntityRequest`](../wiki/CreateEntityRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`CreateGlobalOptionSetRequest`](../wiki/CreateGlobalOptionSetRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`CreateRelationshipRequest`](../wiki/CreateRelationshipRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`DeleteGlobalOptionSetRequest`](../wiki/DeleteGlobalOptionSetRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`DeleteRequest`](../wiki/DeleteRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`DeleteRelationshipRequest`](../wiki/DeleteRelationshipRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`DisassociateRequest`](../wiki/DisassociateRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`DisassociateSingleValuedRequest`](../wiki/DisassociateSingleValuedRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`void`\>

D365 Web Api Response

___

### downloadFile

▸ **downloadFile**(`request`): `Promise`<[`DownloadResponse`](../wiki/DownloadResponse)\>

Download a file from a File Attribute

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`DownloadRequest`](../wiki/DownloadRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`DownloadResponse`](../wiki/DownloadResponse)\>

___

### executeBatch

▸ **executeBatch**(`request?`): `Promise`<`any`[]\>

Executes a batch request. Please call DynamicsWebApi.startBatch() first to start a batch request.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request?` | [`BatchRequest`](../wiki/BatchRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`any`[]\>

D365 Web Api Response

___

### fetch

▸ **fetch**<`T`\>(`request`): `Promise`<[`FetchXmlResponse`](../wiki/FetchXmlResponse)<`T`\>\>

Sends an asynchronous request to execute FetchXml to retrieve records. Returns: DWA.Types.FetchXmlResponse

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`FetchXmlRequest`](../wiki/FetchXmlRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`FetchXmlResponse`](../wiki/FetchXmlResponse)<`T`\>\>

D365 Web Api Response

___

### fetchAll

▸ **fetchAll**<`T`\>(`request`): `Promise`<[`FetchXmlResponse`](../wiki/FetchXmlResponse)<`T`\>\>

Sends an asynchronous request to execute FetchXml to retrieve all records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`FetchAllRequest`](../wiki/FetchAllRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`FetchXmlResponse`](../wiki/FetchXmlResponse)<`T`\>\>

D365 Web Api Response

___

### initializeInstance

▸ **initializeInstance**(`config?`): [`DynamicsWebApi`](../wiki/DynamicsWebApi)

Creates a new instance of DynamicsWebApi. If the config is not provided, it is copied from the current instance.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `config?` | [`Config`](../wiki/Config) | configuration object. |

#### Returns

[`DynamicsWebApi`](../wiki/DynamicsWebApi)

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
| `request` | [`RetrieveRequest`](../wiki/RetrieveRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### retrieveAll

▸ **retrieveAll**<`T`\>(`request`): `Promise`<[`AllResponse`](../wiki/AllResponse)<`T`\>\>

Sends an asynchronous request to retrieve all records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveMultipleRequest`](../wiki/RetrieveMultipleRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`AllResponse`](../wiki/AllResponse)<`T`\>\>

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
| `request` | [`RetrieveAttributeRequest`](../wiki/RetrieveAttributeRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### retrieveAttributes

▸ **retrieveAttributes**<`T`\>(`request`): `Promise`<[`RetrieveMultipleResponse`](../wiki/RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve attribute metadata for a specified entity definition.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveAttributesRequest`](../wiki/RetrieveAttributesRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/RetrieveMultipleResponse)<`T`\>\>

D365 Web Api Response

___

### retrieveCsdlMetadata

▸ **retrieveCsdlMetadata**(`request?`): `Promise`<`string`\>

Retrieves CSDL Document Metadata

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request?` | [`CsdlMetadataRequest`](../wiki/CsdlMetadataRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`string`\>

Unformatted and unparsed CSDL $metadata document.

___

### retrieveEntities

▸ **retrieveEntities**<`T`\>(`request?`): `Promise`<[`RetrieveMultipleResponse`](../wiki/RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve entity definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request?` | [`RetrieveEntitiesRequest`](../wiki/RetrieveEntitiesRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/RetrieveMultipleResponse)<`T`\>\>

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
| `request` | [`RetrieveEntityRequest`](../wiki/RetrieveEntityRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`RetrieveGlobalOptionSetRequest`](../wiki/RetrieveGlobalOptionSetRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### retrieveGlobalOptionSets

▸ **retrieveGlobalOptionSets**<`T`\>(`request?`): `Promise`<[`RetrieveMultipleResponse`](../wiki/RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve Global Option Set definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request?` | [`RetrieveGlobalOptionSetsRequest`](../wiki/RetrieveGlobalOptionSetsRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/RetrieveMultipleResponse)<`T`\>\>

D365 Web Api Response

___

### retrieveMultiple

▸ **retrieveMultiple**<`T`\>(`request`, `nextPageLink?`): `Promise`<[`RetrieveMultipleResponse`](../wiki/RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve records.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`RetrieveMultipleRequest`](../wiki/RetrieveMultipleRequest) | An object that represents all possible options for a current request. |
| `nextPageLink?` | `string` | Use the value of the @odata.nextLink property with a new GET request to return the next page of data. Pass null to retrieveMultipleOptions. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/RetrieveMultipleResponse)<`T`\>\>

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
| `request` | [`RetrieveRelationshipRequest`](../wiki/RetrieveRelationshipRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### retrieveRelationships

▸ **retrieveRelationships**<`T`\>(`request?`): `Promise`<[`RetrieveMultipleResponse`](../wiki/RetrieveMultipleResponse)<`T`\>\>

Sends an asynchronous request to retrieve relationship definitions.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request?` | [`RetrieveRelationshipsRequest`](../wiki/RetrieveRelationshipsRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`<[`RetrieveMultipleResponse`](../wiki/RetrieveMultipleResponse)<`T`\>\>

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
| `config` | [`Config`](../wiki/Config) | Configuration |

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
| `request` | [`UpdateRequest`](../wiki/UpdateRequest)<`TData`\> | An object that represents all possible options for a current request. |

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
| `request` | [`UpdateAttributeRequest`](../wiki/UpdateAttributeRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`UpdateEntityRequest`](../wiki/UpdateEntityRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`UpdateGlobalOptionSetRequest`](../wiki/UpdateGlobalOptionSetRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`UpdateRelationshipRequest`](../wiki/UpdateRelationshipRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`UpdateSinglePropertyRequest`](../wiki/UpdateSinglePropertyRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`UploadRequest`](../wiki/UploadRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`UpsertRequest`](../wiki/UpsertRequest)<`TData`\> | An object that represents all possible options for a current request. |

#### Returns

`Promise`<`TData`\>

D365 Web Api Response
