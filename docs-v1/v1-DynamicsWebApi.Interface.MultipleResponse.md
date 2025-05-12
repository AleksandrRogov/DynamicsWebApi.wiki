[dynamics-web-api-wiki](../wiki/v1-v1-dynamics-web-api) / [DynamicsWebApi](../wiki/v1-Namespace.DynamicsWebApi) / MultipleResponse

# Interface: MultipleResponse\<T\>

## Extended by

- [`AllResponse`](../wiki/v1-DynamicsWebApi.Interface.AllResponse)
- [`RetrieveMultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.RetrieveMultipleResponse)
- [`FetchXmlResponse`](../wiki/v1-DynamicsWebApi.Interface.FetchXmlResponse)

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `T` | `any` |

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="odatacontext"></a> `oDataContext?` | `string` | - |
| <a id="odatacount"></a> `oDataCount?` | `number` | - |
| <a id="value"></a> `value` | `T`[] | Multiple respone entities |
