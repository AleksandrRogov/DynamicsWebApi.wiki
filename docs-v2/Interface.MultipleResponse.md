[dynamics-web-api](../wiki/v2-dynamics-web-api) / MultipleResponse

# Interface: MultipleResponse\<TValue\>

## Extended by

- [`AllResponse`](../wiki/Interface.AllResponse)
- [`RetrieveMultipleResponse`](../wiki/Interface.RetrieveMultipleResponse)
- [`FetchXmlResponse`](../wiki/Interface.FetchXmlResponse)

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `TValue` | `any` |

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="odatacontext"></a> `@odata.context?` | `number` | - |
| <a id="odatacount"></a> `@odata.count?` | `number` | - |
| <a id="odatacontext-1"></a> `oDataContext?` | `string` | - |
| <a id="odatacount-1"></a> `oDataCount?` | `number` | - |
| <a id="value"></a> `value` | `TValue`[] | Multiple respone entities |
