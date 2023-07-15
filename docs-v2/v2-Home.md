# dynamics-web-api

## Table of contents

### Classes

- [DynamicsWebApi](../wiki/DynamicsWebApi)

### Interfaces

- [AccessToken](../wiki/AccessToken)
- [AllResponse](../wiki/AllResponse)
- [ApiConfig](../wiki/ApiConfig)
- [AssociateRequest](../wiki/AssociateRequest)
- [AssociateSingleValuedRequest](../wiki/AssociateSingleValuedRequest)
- [Autocomplete](../wiki/Autocomplete)
- [AutocompleteRequest](../wiki/AutocompleteRequest)
- [AutocompleteResponse](../wiki/AutocompleteResponse)
- [BaseRequest](../wiki/BaseRequest)
- [BatchRequest](../wiki/BatchRequest)
- [BoundActionRequest](../wiki/BoundActionRequest)
- [BoundFunctionRequest](../wiki/BoundFunctionRequest)
- [CRUDRequest](../wiki/CRUDRequest)
- [Config](../wiki/Config)
- [CountAllRequest](../wiki/CountAllRequest)
- [CountRequest](../wiki/CountRequest)
- [CreateAttributeRequest](../wiki/CreateAttributeRequest)
- [CreateEntityRequest](../wiki/CreateEntityRequest)
- [CreateGlobalOptionSetRequest](../wiki/CreateGlobalOptionSetRequest)
- [CreateRelationshipRequest](../wiki/CreateRelationshipRequest)
- [CreateRequest](../wiki/CreateRequest)
- [CsdlMetadataRequest](../wiki/CsdlMetadataRequest)
- [DeleteGlobalOptionSetRequest](../wiki/DeleteGlobalOptionSetRequest)
- [DeleteRelationshipRequest](../wiki/DeleteRelationshipRequest)
- [DeleteRequest](../wiki/DeleteRequest)
- [DisassociateRequest](../wiki/DisassociateRequest)
- [DisassociateSingleValuedRequest](../wiki/DisassociateSingleValuedRequest)
- [DownloadRequest](../wiki/DownloadRequest)
- [DownloadResponse](../wiki/DownloadResponse)
- [Expand](../wiki/Expand)
- [FetchAllRequest](../wiki/FetchAllRequest)
- [FetchXmlRequest](../wiki/FetchXmlRequest)
- [FetchXmlResponse](../wiki/FetchXmlResponse)
- [MultipleResponse](../wiki/MultipleResponse)
- [ProxyConfig](../wiki/ProxyConfig)
- [Request](../wiki/Request)
- [RequestError](../wiki/RequestError)
- [RetrieveAttributeRequest](../wiki/RetrieveAttributeRequest)
- [RetrieveAttributesRequest](../wiki/RetrieveAttributesRequest)
- [RetrieveEntitiesRequest](../wiki/RetrieveEntitiesRequest)
- [RetrieveEntityRequest](../wiki/RetrieveEntityRequest)
- [RetrieveGlobalOptionSetRequest](../wiki/RetrieveGlobalOptionSetRequest)
- [RetrieveGlobalOptionSetsRequest](../wiki/RetrieveGlobalOptionSetsRequest)
- [RetrieveMultipleRequest](../wiki/RetrieveMultipleRequest)
- [RetrieveMultipleResponse](../wiki/RetrieveMultipleResponse)
- [RetrieveRelationshipRequest](../wiki/RetrieveRelationshipRequest)
- [RetrieveRelationshipsRequest](../wiki/RetrieveRelationshipsRequest)
- [RetrieveRequest](../wiki/RetrieveRequest)
- [Search](../wiki/Search)
- [SearchQueryBase](../wiki/SearchQueryBase)
- [SearchRequest](../wiki/SearchRequest)
- [SearchResponse](../wiki/SearchResponse)
- [Suggest](../wiki/Suggest)
- [SuggestRequest](../wiki/SuggestRequest)
- [SuggestResponse](../wiki/SuggestResponse)
- [SuggestResponseValue](../wiki/SuggestResponseValue)
- [UnboundActionRequest](../wiki/UnboundActionRequest)
- [UnboundFunctionRequest](../wiki/UnboundFunctionRequest)
- [UpdateAttributeRequest](../wiki/UpdateAttributeRequest)
- [UpdateEntityRequest](../wiki/UpdateEntityRequest)
- [UpdateGlobalOptionSetRequest](../wiki/UpdateGlobalOptionSetRequest)
- [UpdateRelationshipRequest](../wiki/UpdateRelationshipRequest)
- [UpdateRequest](../wiki/UpdateRequest)
- [UpdateRequestBase](../wiki/UpdateRequestBase)
- [UpdateSinglePropertyRequest](../wiki/UpdateSinglePropertyRequest)
- [UploadRequest](../wiki/UploadRequest)
- [UpsertRequest](../wiki/UpsertRequest)

### Type Aliases

- [AutocompleteFunction](../wiki/v2-Home#autocompletefunction)
- [CallAction](../wiki/v2-Home#callaction)
- [CallFunction](../wiki/v2-Home#callfunction)
- [SearchFunction](../wiki/v2-Home#searchfunction)
- [SearchMode](../wiki/v2-Home#searchmode)
- [SearchType](../wiki/v2-Home#searchtype)
- [SuggestFunction](../wiki/v2-Home#suggestfunction)

## Type Aliases

### AutocompleteFunction

Ƭ **AutocompleteFunction**: (`term`: `string`) => `Promise`<[`AutocompleteResponse`](../wiki/AutocompleteResponse)\>(`request`: [`AutocompleteRequest`](../wiki/AutocompleteRequest)) => `Promise`<[`AutocompleteResponse`](../wiki/AutocompleteResponse)\>

#### Type declaration

▸ (`term`): `Promise`<[`AutocompleteResponse`](../wiki/AutocompleteResponse)\>

Provides autocompletion of input as the user enters text into a form field.

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `term` | `string` | The term to be searched for and has a 100-character limit. |

##### Returns

`Promise`<[`AutocompleteResponse`](../wiki/AutocompleteResponse)\>

Result of autocomplete

▸ (`request`): `Promise`<[`AutocompleteResponse`](../wiki/AutocompleteResponse)\>

Provides autocompletion of input as the user enters text into a form field.

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`AutocompleteRequest`](../wiki/AutocompleteRequest) | An object that represents all possible options for a current request. |

##### Returns

`Promise`<[`AutocompleteResponse`](../wiki/AutocompleteResponse)\>

Result of autocomplete

___

### CallAction

Ƭ **CallAction**: <T\>(`request`: [`BoundActionRequest`](../wiki/BoundActionRequest)<`any`\>) => `Promise`<`T`\><T\>(`request`: [`UnboundActionRequest`](../wiki/UnboundActionRequest)<`any`\>) => `Promise`<`T`\><TResponse, TAction\>(`request`: [`BoundActionRequest`](../wiki/BoundActionRequest)<`TAction`\>) => `Promise`<`TResponse`\><TResponse, TAction\>(`request`: [`UnboundActionRequest`](../wiki/UnboundActionRequest)<`TAction`\>) => `Promise`<`TResponse`\>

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
| `request` | [`BoundActionRequest`](../wiki/BoundActionRequest)<`any`\> | An object that represents all possible options for a current request. |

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
| `request` | [`UnboundActionRequest`](../wiki/UnboundActionRequest)<`any`\> | An object that represents all possible options for a current request. |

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
| `request` | [`BoundActionRequest`](../wiki/BoundActionRequest)<`TAction`\> | An object that represents all possible options for a current request. |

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
| `request` | [`UnboundActionRequest`](../wiki/UnboundActionRequest)<`TAction`\> | An object that represents all possible options for a current request. |

##### Returns

`Promise`<`TResponse`\>

D365 Web Api Response

___

### CallFunction

Ƭ **CallFunction**: <T\>(`name`: `string`) => `Promise`<`T`\><T\>(`request`: [`BoundFunctionRequest`](../wiki/BoundFunctionRequest)) => `Promise`<`T`\><T\>(`request`: [`UnboundFunctionRequest`](../wiki/UnboundFunctionRequest)) => `Promise`<`T`\>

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
| `request` | [`BoundFunctionRequest`](../wiki/BoundFunctionRequest) | An object that represents all possible options for a current request. |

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
| `request` | [`UnboundFunctionRequest`](../wiki/UnboundFunctionRequest) | An object that represents all possible options for a current request. |

##### Returns

`Promise`<`T`\>

D365 Web Api Response

___

### SearchFunction

Ƭ **SearchFunction**: (`term`: `string`) => `Promise`<[`SearchResponse`](../wiki/SearchResponse)<`any`\>\><TValue\>(`request`: [`SearchRequest`](../wiki/SearchRequest)) => `Promise`<[`SearchResponse`](../wiki/SearchResponse)<`TValue`\>\>

#### Type declaration

▸ (`term`): `Promise`<[`SearchResponse`](../wiki/SearchResponse)<`any`\>\>

Provides a search results page.

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `term` | `string` | The term to be searched for and has a max 100-character limit. |

##### Returns

`Promise`<[`SearchResponse`](../wiki/SearchResponse)<`any`\>\>

Search result

▸ <`TValue`\>(`request`): `Promise`<[`SearchResponse`](../wiki/SearchResponse)<`TValue`\>\>

Provides a search results page.

##### Type parameters

| Name | Type |
| :------ | :------ |
| `TValue` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`SearchRequest`](../wiki/SearchRequest) | An object that represents all possible options for a current request. |

##### Returns

`Promise`<[`SearchResponse`](../wiki/SearchResponse)<`TValue`\>\>

Search result

___

### SearchMode

Ƭ **SearchMode**: ``"any"`` \| ``"all"``

___

### SearchType

Ƭ **SearchType**: ``"simple"`` \| ``"full"``

___

### SuggestFunction

Ƭ **SuggestFunction**: (`term`: `string`) => `Promise`<[`SuggestResponse`](../wiki/SuggestResponse)<`any`\>\><TValueDocument\>(`request`: [`SuggestRequest`](../wiki/SuggestRequest)) => `Promise`<[`SuggestResponse`](../wiki/SuggestResponse)<`TValueDocument`\>\>

#### Type declaration

▸ (`term`): `Promise`<[`SuggestResponse`](../wiki/SuggestResponse)<`any`\>\>

Provides suggestions as the user enters text into a form field.

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `term` | `string` | The term to be searched for and has min 3 characters to a max 100-character limit. |

##### Returns

`Promise`<[`SuggestResponse`](../wiki/SuggestResponse)<`any`\>\>

Suggestions result

▸ <`TValueDocument`\>(`request`): `Promise`<[`SuggestResponse`](../wiki/SuggestResponse)<`TValueDocument`\>\>

Provides suggestions as the user enters text into a form field.

##### Type parameters

| Name | Type |
| :------ | :------ |
| `TValueDocument` | `any` |

##### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `request` | [`SuggestRequest`](../wiki/SuggestRequest) | An object that represents all possible options for a current request. |

##### Returns

`Promise`<[`SuggestResponse`](../wiki/SuggestResponse)<`TValueDocument`\>\>

Suggestions result
