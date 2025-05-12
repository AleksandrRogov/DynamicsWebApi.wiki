[dynamics-web-api](../wiki/v2-dynamics-web-api) / FetchXmlResponse

# Interface: FetchXmlResponse\<TValue\>

## Extends

- [`MultipleResponse`](../wiki/Interface.MultipleResponse)\<`TValue`\>

## Type Parameters

| Type Parameter |
| ------ |
| `TValue` |

## Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="microsoftdynamicscrmtotalrecordcount"></a> `@Microsoft.Dynamics.CRM.totalrecordcount?` | `number` | - | - |
| <a id="microsoftdynamicscrmtotalrecordcountlimitexceeded"></a> `@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded?` | `boolean` | - | - |
| <a id="odatacontext"></a> `@odata.context?` | `number` | - | [`MultipleResponse`](../wiki/Interface.MultipleResponse).[`@odata.context`](../wiki/Interface.MultipleResponse#odatacontext) |
| <a id="odatacount"></a> `@odata.count?` | `number` | - | [`MultipleResponse`](../wiki/Interface.MultipleResponse).[`@odata.count`](../wiki/Interface.MultipleResponse#odatacount) |
| <a id="odatacontext-1"></a> `oDataContext?` | `string` | - | [`MultipleResponse`](../wiki/Interface.MultipleResponse).[`oDataContext`](../wiki/Interface.MultipleResponse#odatacontext-1) |
| <a id="odatacount-1"></a> `oDataCount?` | `number` | - | [`MultipleResponse`](../wiki/Interface.MultipleResponse).[`oDataCount`](../wiki/Interface.MultipleResponse#odatacount-1) |
| <a id="paginginfo"></a> `PagingInfo?` | `object` | Paging information | - |
| `PagingInfo.cookie?` | `string` | Next page cookie | - |
| `PagingInfo.nextPage?` | `number` | Number of the next page | - |
| <a id="value"></a> `value` | `TValue`[] | Multiple respone entities | [`MultipleResponse`](../wiki/Interface.MultipleResponse).[`value`](../wiki/Interface.MultipleResponse#value) |
