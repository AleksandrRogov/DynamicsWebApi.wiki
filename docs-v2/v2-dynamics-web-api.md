dynamics-web-api

# dynamics-web-api

## Table of contents

### Classes

- [DynamicsWebApi](classes/DynamicsWebApi.md)

### Interfaces

- [AccessToken](interfaces/AccessToken.md)
- [AllResponse](interfaces/AllResponse.md)
- [ApiConfig](interfaces/ApiConfig.md)
- [AssociateRequest](interfaces/AssociateRequest.md)
- [AssociateSingleValuedRequest](interfaces/AssociateSingleValuedRequest.md)
- [Autocomplete](interfaces/Autocomplete.md)
- [AutocompleteRequest](interfaces/AutocompleteRequest.md)
- [AutocompleteResponse](interfaces/AutocompleteResponse.md)
- [BaseRequest](interfaces/BaseRequest.md)
- [BatchRequest](interfaces/BatchRequest.md)
- [BoundActionRequest](interfaces/BoundActionRequest.md)
- [BoundFunctionRequest](interfaces/BoundFunctionRequest.md)
- [CRUDRequest](interfaces/CRUDRequest.md)
- [Config](interfaces/Config.md)
- [CountAllRequest](interfaces/CountAllRequest.md)
- [CountRequest](interfaces/CountRequest.md)
- [CreateAttributeRequest](interfaces/CreateAttributeRequest.md)
- [CreateEntityRequest](interfaces/CreateEntityRequest.md)
- [CreateGlobalOptionSetRequest](interfaces/CreateGlobalOptionSetRequest.md)
- [CreateRelationshipRequest](interfaces/CreateRelationshipRequest.md)
- [CreateRequest](interfaces/CreateRequest.md)
- [CsdlMetadataRequest](interfaces/CsdlMetadataRequest.md)
- [DeleteGlobalOptionSetRequest](interfaces/DeleteGlobalOptionSetRequest.md)
- [DeleteRelationshipRequest](interfaces/DeleteRelationshipRequest.md)
- [DeleteRequest](interfaces/DeleteRequest.md)
- [DisassociateRequest](interfaces/DisassociateRequest.md)
- [DisassociateSingleValuedRequest](interfaces/DisassociateSingleValuedRequest.md)
- [DownloadRequest](interfaces/DownloadRequest.md)
- [DownloadResponse](interfaces/DownloadResponse.md)
- [Expand](interfaces/Expand.md)
- [FetchAllRequest](interfaces/FetchAllRequest.md)
- [FetchXmlRequest](interfaces/FetchXmlRequest.md)
- [FetchXmlResponse](interfaces/FetchXmlResponse.md)
- [MultipleResponse](interfaces/MultipleResponse.md)
- [ProxyConfig](interfaces/ProxyConfig.md)
- [Request](interfaces/Request.md)
- [RequestError](interfaces/RequestError.md)
- [RetrieveAttributeRequest](interfaces/RetrieveAttributeRequest.md)
- [RetrieveAttributesRequest](interfaces/RetrieveAttributesRequest.md)
- [RetrieveEntitiesRequest](interfaces/RetrieveEntitiesRequest.md)
- [RetrieveEntityRequest](interfaces/RetrieveEntityRequest.md)
- [RetrieveGlobalOptionSetRequest](interfaces/RetrieveGlobalOptionSetRequest.md)
- [RetrieveGlobalOptionSetsRequest](interfaces/RetrieveGlobalOptionSetsRequest.md)
- [RetrieveMultipleRequest](interfaces/RetrieveMultipleRequest.md)
- [RetrieveMultipleResponse](interfaces/RetrieveMultipleResponse.md)
- [RetrieveRelationshipRequest](interfaces/RetrieveRelationshipRequest.md)
- [RetrieveRelationshipsRequest](interfaces/RetrieveRelationshipsRequest.md)
- [RetrieveRequest](interfaces/RetrieveRequest.md)
- [Search](interfaces/Search.md)
- [SearchQueryBase](interfaces/SearchQueryBase.md)
- [SearchRequest](interfaces/SearchRequest.md)
- [SearchResponse](interfaces/SearchResponse.md)
- [Suggest](interfaces/Suggest.md)
- [SuggestRequest](interfaces/SuggestRequest.md)
- [SuggestResponse](interfaces/SuggestResponse.md)
- [SuggestResponseValue](interfaces/SuggestResponseValue.md)
- [UnboundActionRequest](interfaces/UnboundActionRequest.md)
- [UnboundFunctionRequest](interfaces/UnboundFunctionRequest.md)
- [UpdateAttributeRequest](interfaces/UpdateAttributeRequest.md)
- [UpdateEntityRequest](interfaces/UpdateEntityRequest.md)
- [UpdateGlobalOptionSetRequest](interfaces/UpdateGlobalOptionSetRequest.md)
- [UpdateRelationshipRequest](interfaces/UpdateRelationshipRequest.md)
- [UpdateRequest](interfaces/UpdateRequest.md)
- [UpdateRequestBase](interfaces/UpdateRequestBase.md)
- [UpdateSinglePropertyRequest](interfaces/UpdateSinglePropertyRequest.md)
- [UploadRequest](interfaces/UploadRequest.md)
- [UpsertRequest](interfaces/UpsertRequest.md)

### Type Aliases

- [AutocompleteFunction](v2-dynamics-web-api.md#autocompletefunction)
- [CallAction](v2-dynamics-web-api.md#callaction)
- [CallFunction](v2-dynamics-web-api.md#callfunction)
- [SearchFunction](v2-dynamics-web-api.md#searchfunction)
- [SearchMode](v2-dynamics-web-api.md#searchmode)
- [SearchType](v2-dynamics-web-api.md#searchtype)
- [SuggestFunction](v2-dynamics-web-api.md#suggestfunction)

## Type Aliases

### AutocompleteFunction

Ƭ **AutocompleteFunction**: (`term`: `string`) => `Promise`<[`AutocompleteResponse`](interfaces/AutocompleteResponse.md)\>(`request`: [`AutocompleteRequest`](interfaces/AutocompleteRequest.md)) => `Promise`<[`AutocompleteResponse`](interfaces/AutocompleteResponse.md)\>

#### Type declaration

▸ (`term`): `Promise`<[`AutocompleteResponse`](interfaces/AutocompleteResponse.md)\>

Provides autocompletion of input as the user enters text into a form field.

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `term` | `string` | The term to be searched for and has a 100-character limit. |

##### Returns

`Promise`<[`AutocompleteResponse`](interfaces/AutocompleteResponse.md)\>

Result of autocomplete

▸ (`request`): `Promise`<[`AutocompleteResponse`](interfaces/AutocompleteResponse.md)\>

Provides autocompletion of input as the user enters text into a form field.

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`AutocompleteRequest`](interfaces/AutocompleteRequest.md) | An object that represents all possible options for a current request. |

##### Returns

`Promise`<[`AutocompleteResponse`](interfaces/AutocompleteResponse.md)\>

Result of autocomplete

___

### CallAction

Ƭ **CallAction**: <T\>(`request`: [`BoundActionRequest`](interfaces/BoundActionRequest.md)<`any`\>) => `Promise`<`T`\><T\>(`request`: [`UnboundActionRequest`](interfaces/UnboundActionRequest.md)<`any`\>) => `Promise`<`T`\><TResponse, TAction\>(`request`: [`BoundActionRequest`](interfaces/BoundActionRequest.md)<`TAction`\>) => `Promise`<`TResponse`\><TResponse, TAction\>(`request`: [`UnboundActionRequest`](interfaces/UnboundActionRequest.md)<`TAction`\>) => `Promise`<`TResponse`\>

#### Type declaration

▸ <`T`\>(`request`): `Promise`<`T`\>

Calls a bound Web API action (bound to a particular table row)

##### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`BoundActionRequest`](interfaces/BoundActionRequest.md)<`any`\> | An object that represents all possible options for a current request. |

##### Returns

`Promise`<`T`\>

D365 Web Api Response

▸ <`T`\>(`request`): `Promise`<`T`\>

Calls an unbound Web API action (not bound to a particular table row)

##### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UnboundActionRequest`](interfaces/UnboundActionRequest.md)<`any`\> | An object that represents all possible options for a current request. |

##### Returns

`Promise`<`T`\>

D365 Web Api Response

▸ <`TResponse`, `TAction`\>(`request`): `Promise`<`TResponse`\>

Calls a bound Web API action (bound to a particular table row)

##### Type parameters

| Name | Type |
| :------ | :------ |
| `TResponse` | `any` |
| `TAction` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`BoundActionRequest`](interfaces/BoundActionRequest.md)<`TAction`\> | An object that represents all possible options for a current request. |

##### Returns

`Promise`<`TResponse`\>

D365 Web Api Response

▸ <`TResponse`, `TAction`\>(`request`): `Promise`<`TResponse`\>

Calls an unbound Web API action (not bound to a particular table row)

##### Type parameters

| Name | Type |
| :------ | :------ |
| `TResponse` | `any` |
| `TAction` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UnboundActionRequest`](interfaces/UnboundActionRequest.md)<`TAction`\> | An object that represents all possible options for a current request. |

##### Returns

`Promise`<`TResponse`\>

D365 Web Api Response

___

### CallFunction

Ƭ **CallFunction**: <T\>(`name`: `string`) => `Promise`<`T`\><T\>(`request`: [`BoundFunctionRequest`](interfaces/BoundFunctionRequest.md)) => `Promise`<`T`\><T\>(`request`: [`UnboundFunctionRequest`](interfaces/UnboundFunctionRequest.md)) => `Promise`<`T`\>

#### Type declaration

▸ <`T`\>(`name`): `Promise`<`T`\>

Calls a Web API function

##### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `name` | `string` | The name of a function. |

##### Returns

`Promise`<`T`\>

D365 Web Api Response

▸ <`T`\>(`request`): `Promise`<`T`\>

Calls a bound Web API function

##### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`BoundFunctionRequest`](interfaces/BoundFunctionRequest.md) | An object that represents all possible options for a current request. |

##### Returns

`Promise`<`T`\>

D365 Web Api Response

▸ <`T`\>(`request`): `Promise`<`T`\>

Calls an unbound Web API function (not bound to a particular table row)

##### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`UnboundFunctionRequest`](interfaces/UnboundFunctionRequest.md) | An object that represents all possible options for a current request. |

##### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### SearchFunction

Ƭ **SearchFunction**: (`term`: `string`) => `Promise`<[`SearchResponse`](interfaces/SearchResponse.md)<`any`\>\><TValue\>(`request`: [`SearchRequest`](interfaces/SearchRequest.md)) => `Promise`<[`SearchResponse`](interfaces/SearchResponse.md)<`TValue`\>\>

#### Type declaration

▸ (`term`): `Promise`<[`SearchResponse`](interfaces/SearchResponse.md)<`any`\>\>

Provides a search results page.

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `term` | `string` | The term to be searched for and has a max 100-character limit. |

##### Returns

`Promise`<[`SearchResponse`](interfaces/SearchResponse.md)<`any`\>\>

Search result

▸ <`TValue`\>(`request`): `Promise`<[`SearchResponse`](interfaces/SearchResponse.md)<`TValue`\>\>

Provides a search results page.

##### Type parameters

| Name | Type |
| :------ | :------ |
| `TValue` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`SearchRequest`](interfaces/SearchRequest.md) | An object that represents all possible options for a current request. |

##### Returns

`Promise`<[`SearchResponse`](interfaces/SearchResponse.md)<`TValue`\>\>

Search result

___

### SearchMode

Ƭ **SearchMode**: ``"any"`` \| ``"all"``

___

### SearchType

Ƭ **SearchType**: ``"simple"`` \| ``"full"``

___

### SuggestFunction

Ƭ **SuggestFunction**: (`term`: `string`) => `Promise`<[`SuggestResponse`](interfaces/SuggestResponse.md)<`any`\>\><TValueDocument\>(`request`: [`SuggestRequest`](interfaces/SuggestRequest.md)) => `Promise`<[`SuggestResponse`](interfaces/SuggestResponse.md)<`TValueDocument`\>\>

#### Type declaration

▸ (`term`): `Promise`<[`SuggestResponse`](interfaces/SuggestResponse.md)<`any`\>\>

Provides suggestions as the user enters text into a form field.

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `term` | `string` | The term to be searched for and has min 3 characters to a max 100-character limit. |

##### Returns

`Promise`<[`SuggestResponse`](interfaces/SuggestResponse.md)<`any`\>\>

Suggestions result

▸ <`TValueDocument`\>(`request`): `Promise`<[`SuggestResponse`](interfaces/SuggestResponse.md)<`TValueDocument`\>\>

Provides suggestions as the user enters text into a form field.

##### Type parameters

| Name | Type |
| :------ | :------ |
| `TValueDocument` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`SuggestRequest`](interfaces/SuggestRequest.md) | An object that represents all possible options for a current request. |

##### Returns

`Promise`<[`SuggestResponse`](interfaces/SuggestResponse.md)<`TValueDocument`\>\>

Suggestions result
