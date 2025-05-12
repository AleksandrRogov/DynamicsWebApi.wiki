[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / AllResponse

# Interface: AllResponse\<T\>

## Extends

- [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse)\<`T`\>

## Type Parameters

| Type Parameter |
| ------ |
| `T` |

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="odatacontext"></a> `oDataContext?` | `string` | - | [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse).[`oDataContext`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse#odatacontext) |
| <a id="odatacount"></a> `oDataCount?` | `number` | - | [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse).[`oDataCount`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse#odatacount) |
| <a id="odatadeltalink"></a> `oDataDeltaLink?` | `string` | @odata.deltaLink value | - |
| <a id="value"></a> `value?` | `T`[] | Multiple respone entities | [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse).[`value`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse#value) |
