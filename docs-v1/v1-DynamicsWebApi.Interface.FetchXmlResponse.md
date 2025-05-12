[dynamics-web-api-wiki](../wiki/v1-v1-dynamics-web-api) / [DynamicsWebApi](../wiki/v1-Namespace.DynamicsWebApi) / FetchXmlResponse

# Interface: FetchXmlResponse\<T\>

## Extends

- [`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse)\<`T`\>

## Type Parameters

| Type Parameter |
| ------ |
| `T` |

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="microsoftdynamicscrmtotalrecordcount"></a> `@Microsoft.Dynamics.CRM.totalrecordcount?` | `number` | - | - |
| <a id="microsoftdynamicscrmtotalrecordcountlimitexceeded"></a> `@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded?` | `boolean` | - | - |
| <a id="odatacontext"></a> `oDataContext?` | `string` | - | [`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse).[`oDataContext`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse#odatacontext) |
| <a id="odatacount"></a> `oDataCount?` | `number` | - | [`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse).[`oDataCount`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse#odatacount) |
| <a id="paginginfo"></a> `PagingInfo?` | `object` | Paging information | - |
| `PagingInfo.cookie?` | `string` | Next page cookie | - |
| `PagingInfo.nextPage?` | `number` | Number of the next page | - |
| <a id="value"></a> `value` | `T`[] | Multiple respone entities | [`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse).[`value`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse#value) |
