[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / MultipleResponse

# Interface: MultipleResponse\<T\>

## Extended by

- [`AllResponse`](../wiki/callbacks-DynamicsWebApi.Interface.AllResponse)
- [`RetrieveMultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.RetrieveMultipleResponse)
- [`FetchXmlResponse`](../wiki/callbacks-DynamicsWebApi.Interface.FetchXmlResponse)

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `T` | `any` |

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="odatacontext"></a> `oDataContext?` | `string` | - |
| <a id="odatacount"></a> `oDataCount?` | `number` | - |
| <a id="value"></a> `value?` | `T`[] | Multiple respone entities |
