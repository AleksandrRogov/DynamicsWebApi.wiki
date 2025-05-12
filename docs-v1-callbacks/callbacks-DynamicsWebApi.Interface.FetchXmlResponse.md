[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / FetchXmlResponse

# Interface: FetchXmlResponse\<T\>

## Extends

- [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse)\<`T`\>

## Type Parameters

| Type Parameter |
| ------ |
| `T` |

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="microsoftdynamicscrmtotalrecordcount"></a> `@Microsoft.Dynamics.CRM.totalrecordcount?` | `number` | - | - |
| <a id="microsoftdynamicscrmtotalrecordcountlimitexceeded"></a> `@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded?` | `boolean` | - | - |
| <a id="odatacontext"></a> `oDataContext?` | `string` | - | [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse).[`oDataContext`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse#odatacontext) |
| <a id="odatacount"></a> `oDataCount?` | `number` | - | [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse).[`oDataCount`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse#odatacount) |
| <a id="paginginfo"></a> `PagingInfo?` | `object` | Paging information | - |
| `PagingInfo.cookie?` | `string` | Next page cookie | - |
| `PagingInfo.nextPage?` | `number` | Number of the next page | - |
| <a id="value"></a> `value?` | `T`[] | Multiple respone entities | [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse).[`value`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse#value) |
