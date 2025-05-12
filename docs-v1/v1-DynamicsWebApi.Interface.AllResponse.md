[dynamics-web-api-wiki](../wiki/v1-v1-dynamics-web-api) / [DynamicsWebApi](../wiki/v1-Namespace.DynamicsWebApi) / AllResponse

# Interface: AllResponse\<T\>

## Extends

- [`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse)\<`T`\>

## Type Parameters

| Type Parameter |
| ------ |
| `T` |

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="odatacontext"></a> `oDataContext?` | `string` | - | [`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse).[`oDataContext`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse#odatacontext) |
| <a id="odatacount"></a> `oDataCount?` | `number` | - | [`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse).[`oDataCount`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse#odatacount) |
| <a id="odatadeltalink"></a> `oDataDeltaLink?` | `string` | @odata.deltaLink value | - |
| <a id="value"></a> `value` | `T`[] | Multiple respone entities | [`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse).[`value`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse#value) |
