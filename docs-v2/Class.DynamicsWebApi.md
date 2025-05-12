[dynamics-web-api](../wiki/v2-dynamics-web-api) / DynamicsWebApi

# Class: DynamicsWebApi

Microsoft Dataverse Web API helper library for Node.js and Browser.
It is compatible with: Dataverse, Dynamics 365 (online), Dynamics 365 (on-premise), Dynamics CRM 2016, Dynamics CRM Online.

## Constructors

### Constructor

> **new DynamicsWebApi**(`config?`): `DynamicsWebApi`

Initializes a new instance of DynamicsWebApi

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `config?` | [`Config`](../wiki/Interface.Config) | Configuration object |

#### Returns

`DynamicsWebApi`

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="autocomplete"></a> `autocomplete` | `AutocompleteFunction` | Provides autocompletion of input as the user enters text into a form field. **Param** An object that represents all possible options for a current request. |
| <a id="callaction"></a> `callAction` | `CallAction` | Calls a Web API action **Param** An object that represents all possible options for a current request. **Template** Type of the response to be returned. **Template** Type of the action to be executed. |
| <a id="callfunction"></a> `callFunction` | `CallFunction` | Calls a Web API function **Param** An object that represents all possible options for a current request. **Template** Type of the response to be returned. |
| <a id="query"></a> `query` | `QueryFunction` | The query operation returns search results based on a search term. **Param** An object that represents all possible options for a current request. |
| <a id="search"></a> ~~`search`~~ | `SearchFunction` | **Deprecated** Use "query" instead. Provides a search results page. **Param** An object that represents all possible options for a current request. |
| <a id="suggest"></a> `suggest` | `SuggestFunction` | Provides suggestions as the user enters text into a form field. **Param** An object that represents all possible options for a current request. |
| <a id="utility"></a> `Utility` | `object` | - |
| `Utility.getCollectionName` | (`entityName`) => `null` \| `string` | Searches for a collection name by provided entity name in a cached entity metadata. The returned collection name can be null. |

## Methods

### associate()

> **associate**(`request`): `Promise`\<`void`\>

Associate for a collection-valued navigation property. (1:N or N:N)

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`AssociateRequest`](../wiki/Interface.AssociateRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`void`\>

D365 Web Api Response

***

### associateSingleValued()

> **associateSingleValued**(`request`): `Promise`\<`void`\>

Associate for a single-valued navigation property. (1:N)

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`AssociateSingleValuedRequest`](../wiki/Interface.AssociateSingleValuedRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`void`\>

D365 Web Api Response

***

### cancelBackgroundOperation()

> **cancelBackgroundOperation**(`backgroundOperationId`): `Promise`\<[`BackgroundOperationStatusResponse`](../wiki/TypeAlias.BackgroundOperationStatusResponse)\>

Cancels a background operation via the status monitor resource.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `backgroundOperationId` | `string` | The ID of the background operation. |

#### Returns

`Promise`\<[`BackgroundOperationStatusResponse`](../wiki/TypeAlias.BackgroundOperationStatusResponse)\>

Background operation status.

***

### count()

> **count**(`request`): `Promise`\<`number`\>

Sends an asynchronous request to count records. IMPORTANT! The count value does not represent the total number of entities in the system.
It is limited by the maximum number of entities that can be returned. Returns: Number

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`CountRequest`](../wiki/Interface.CountRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`number`\>

D365 Web Api Response

***

### countAll()

> **countAll**(`request`): `Promise`\<`number`\>

Sends an asynchronous request to count records. Returns: Number

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`CountAllRequest`](../wiki/Interface.CountAllRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`number`\>

D365 Web Api Response

***

### create()

> **create**\<`TData`, `TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to create a new record.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TData` | `any` | Type of the data to be created. |
| `TResponse` | `TData` | Type of the response to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`CreateRequest`](../wiki/Interface.CreateRequest)\<`TData`\> | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

#### Example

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

***

### createAttribute()

> **createAttribute**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to create an attribute.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`CreateAttributeRequest`](../wiki/Interface.CreateAttributeRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### createEntity()

> **createEntity**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to create an entity definition.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`CreateEntityRequest`](../wiki/Interface.CreateEntityRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### createGlobalOptionSet()

> **createGlobalOptionSet**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to create a Global Option Set definition

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`CreateGlobalOptionSetRequest`](../wiki/Interface.CreateGlobalOptionSetRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### createRelationship()

> **createRelationship**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to create a relationship definition.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`CreateRelationshipRequest`](../wiki/Interface.CreateRelationshipRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### deleteGlobalOptionSet()

> **deleteGlobalOptionSet**(`request`): `Promise`\<`any`\>

Sends an asynchronous request to delete a Global Option Set.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`DeleteGlobalOptionSetRequest`](../wiki/Interface.DeleteGlobalOptionSetRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`any`\>

D365 Web Api Response

***

### deleteRecord()

> **deleteRecord**(`request`): `Promise`\<`any`\>

Sends an asynchronous request to delete a record.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`DeleteRequest`](../wiki/Interface.DeleteRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`any`\>

D365 Web Api Response

***

### deleteRelationship()

> **deleteRelationship**(`request`): `Promise`\<`any`\>

Sends an asynchronous request to delete a relationship definition.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`DeleteRelationshipRequest`](../wiki/Interface.DeleteRelationshipRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`any`\>

D365 Web Api Response

***

### disassociate()

> **disassociate**(`request`): `Promise`\<`void`\>

Disassociate for a collection-valued navigation property.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`DisassociateRequest`](../wiki/Interface.DisassociateRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`void`\>

D365 Web Api Response

***

### disassociateSingleValued()

> **disassociateSingleValued**(`request`): `Promise`\<`void`\>

Removes a reference to an entity for a single-valued navigation property. (1:N)

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`DisassociateSingleValuedRequest`](../wiki/Interface.DisassociateSingleValuedRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`void`\>

D365 Web Api Response

***

### downloadFile()

> **downloadFile**(`request`): `Promise`\<[`DownloadResponse`](../wiki/Interface.DownloadResponse)\>

Download a file from a File Attribute

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`DownloadRequest`](../wiki/Interface.DownloadRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<[`DownloadResponse`](../wiki/Interface.DownloadResponse)\>

***

### executeBatch()

> **executeBatch**(`request?`): `Promise`\<`any`[]\>

Executes a batch request. Please call DynamicsWebApi.startBatch() first to start a batch request.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request?` | [`BatchRequest`](../wiki/Interface.BatchRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`any`[]\>

D365 Web Api Response

***

### fetch()

> **fetch**\<`TValue`\>(`request`): `Promise`\<[`FetchXmlResponse`](../wiki/Interface.FetchXmlResponse)\<`TValue`\>\>

Sends an asynchronous request to execute FetchXml to retrieve records. Returns: DWA.Types.FetchXmlResponse

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TValue` | `any` | Type of the item returned in the "value" array. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`FetchXmlRequest`](../wiki/Interface.FetchXmlRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<[`FetchXmlResponse`](../wiki/Interface.FetchXmlResponse)\<`TValue`\>\>

D365 Web Api Response

***

### fetchAll()

> **fetchAll**\<`TValue`\>(`request`): `Promise`\<[`FetchXmlResponse`](../wiki/Interface.FetchXmlResponse)\<`TValue`\>\>

Sends an asynchronous request to execute FetchXml to retrieve all records.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TValue` | `any` | Type of the item returned in the "value" array. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`FetchAllRequest`](../wiki/Interface.FetchAllRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<[`FetchXmlResponse`](../wiki/Interface.FetchXmlResponse)\<`TValue`\>\>

D365 Web Api Response

***

### getBackgroundOperationStatus()

> **getBackgroundOperationStatus**(`backgroundOperationId`): `Promise`\<[`BackgroundOperationStatusResponse`](../wiki/TypeAlias.BackgroundOperationStatusResponse)\>

Sends a request to the status monitor resource.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `backgroundOperationId` | `string` | The ID of the background operation. |

#### Returns

`Promise`\<[`BackgroundOperationStatusResponse`](../wiki/TypeAlias.BackgroundOperationStatusResponse)\>

Background operation status.

***

### initializeInstance()

> **initializeInstance**(`config?`): `DynamicsWebApi`

Creates a new instance of DynamicsWebApi. If config is not provided, it is copied from a current instance.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `config?` | [`Config`](../wiki/Interface.Config) | configuration object. |

#### Returns

`DynamicsWebApi`

A new instance of DynamicsWebApi

***

### retrieve()

> **retrieve**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to retrieve a record.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the response to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`RetrieveRequest`](../wiki/Interface.RetrieveRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

#### Example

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

***

### retrieveAll()

> **retrieveAll**\<`TValue`\>(`request`): `Promise`\<[`AllResponse`](../wiki/Interface.AllResponse)\<`TValue`\>\>

Sends an asynchronous request to retrieve all records.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TValue` | `any` | Type of the item returned in the "value" array. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`RetrieveMultipleRequest`](../wiki/Interface.RetrieveMultipleRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<[`AllResponse`](../wiki/Interface.AllResponse)\<`TValue`\>\>

D365 Web Api Response

***

### retrieveAttribute()

> **retrieveAttribute**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to retrieve a specific attribute metadata for a specified entity definition.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`RetrieveAttributeRequest`](../wiki/Interface.RetrieveAttributeRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### retrieveAttributes()

> **retrieveAttributes**\<`TValue`\>(`request`): `Promise`\<[`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)\<`TValue`\>\>

Sends an asynchronous request to retrieve attribute metadata for a specified entity definition.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TValue` | `any` | Type of the item returned in the "value" array. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`RetrieveAttributesRequest`](../wiki/Interface.RetrieveAttributesRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<[`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)\<`TValue`\>\>

D365 Web Api Response

***

### retrieveCsdlMetadata()

> **retrieveCsdlMetadata**(`request?`): `Promise`\<`string`\>

Retrieves a CSDL Document Metadata

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request?` | [`CsdlMetadataRequest`](../wiki/Interface.CsdlMetadataRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`string`\>

A raw CSDL $metadata document.

***

### retrieveEntities()

> **retrieveEntities**\<`TValue`\>(`request?`): `Promise`\<[`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)\<`TValue`\>\>

Sends an asynchronous request to retrieve entity definitions.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TValue` | `any` | Type of the item returned in the "value" array. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request?` | [`RetrieveEntitiesRequest`](../wiki/Interface.RetrieveEntitiesRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<[`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)\<`TValue`\>\>

D365 Web Api Response

***

### retrieveEntity()

> **retrieveEntity**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to retrieve a specific entity definition.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`RetrieveEntityRequest`](../wiki/Interface.RetrieveEntityRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### retrieveGlobalOptionSet()

> **retrieveGlobalOptionSet**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to retrieve Global Option Set definitions.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`RetrieveGlobalOptionSetRequest`](../wiki/Interface.RetrieveGlobalOptionSetRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### retrieveGlobalOptionSets()

> **retrieveGlobalOptionSets**\<`TValue`\>(`request?`): `Promise`\<[`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)\<`TValue`\>\>

Sends an asynchronous request to retrieve Global Option Set definitions.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TValue` | `any` | Type of the item returned in the "value" array. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request?` | [`RetrieveGlobalOptionSetsRequest`](../wiki/Interface.RetrieveGlobalOptionSetsRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<[`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)\<`TValue`\>\>

D365 Web Api Response

***

### retrieveMultiple()

> **retrieveMultiple**\<`TValue`\>(`request`, `nextPageLink?`): `Promise`\<[`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)\<`TValue`\>\>

Sends an asynchronous request to retrieve records.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TValue` | `any` | Type of the item returned in the "value" array. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`RetrieveMultipleRequest`](../wiki/Interface.RetrieveMultipleRequest) | An object that represents all possible options for a current request. |
| `nextPageLink?` | `string` | Use the value of the @odata.nextLink property with a new GET request to return the next page of data. Pass null to retrieveMultipleOptions. |

#### Returns

`Promise`\<[`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)\<`TValue`\>\>

D365 Web Api Response

***

### retrieveRelationship()

> **retrieveRelationship**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to retrieve a specific relationship definition.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`RetrieveRelationshipRequest`](../wiki/Interface.RetrieveRelationshipRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### retrieveRelationships()

> **retrieveRelationships**\<`TValue`\>(`request?`): `Promise`\<[`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)\<`TValue`\>\>

Sends an asynchronous request to retrieve relationship definitions.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TValue` | `any` | Type of the item returned in the "value" array. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request?` | [`RetrieveRelationshipsRequest`](../wiki/Interface.RetrieveRelationshipsRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<[`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)\<`TValue`\>\>

D365 Web Api Response

***

### setConfig()

> **setConfig**(`config`): `void`

Merges provided configuration properties with an existing one.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `config` | [`Config`](../wiki/Interface.Config) | Configuration |

#### Returns

`void`

#### Example

```ts
dynamicsWebApi.setConfig({ serverUrl: 'https://contoso.api.crm.dynamics.com/' });
```

***

### startBatch()

> **startBatch**(): `void`

Starts a batch request.

#### Returns

`void`

***

### update()

> **update**\<`TData`, `TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to update a record.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TData` | `any` | Type of the data to be created. |
| `TResponse` | `TData` | Type of the response to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`UpdateRequest`](../wiki/Interface.UpdateRequest)\<`TData`\> | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### updateAttribute()

> **updateAttribute**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to update an attribute.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`UpdateAttributeRequest`](../wiki/Interface.UpdateAttributeRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### updateEntity()

> **updateEntity**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to update an entity definition.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`UpdateEntityRequest`](../wiki/Interface.UpdateEntityRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### updateGlobalOptionSet()

> **updateGlobalOptionSet**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to update a Global Option Set.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`UpdateGlobalOptionSetRequest`](../wiki/Interface.UpdateGlobalOptionSetRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### updateRelationship()

> **updateRelationship**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to update a relationship definition.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the metadata to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`UpdateRelationshipRequest`](../wiki/Interface.UpdateRelationshipRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### updateSingleProperty()

> **updateSingleProperty**\<`TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to update a single value in the record.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TResponse` | `any` | Type of the response to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`UpdateSinglePropertyRequest`](../wiki/Interface.UpdateSinglePropertyRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response

***

### uploadFile()

> **uploadFile**(`request`): `Promise`\<`void`\>

Upload file to a File Attribute

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`UploadRequest`](../wiki/Interface.UploadRequest) | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`void`\>

***

### upsert()

> **upsert**\<`TData`, `TResponse`\>(`request`): `Promise`\<`TResponse`\>

Sends an asynchronous request to upsert a record.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| `TData` | `any` | Type of the data to be created. |
| `TResponse` | `TData` | Type of the response to be returned. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`UpsertRequest`](../wiki/Interface.UpsertRequest)\<`TData`\> | An object that represents all possible options for a current request. |

#### Returns

`Promise`\<`TResponse`\>

D365 Web Api Response
