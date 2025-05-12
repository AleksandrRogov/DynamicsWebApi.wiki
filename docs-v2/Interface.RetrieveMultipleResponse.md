[dynamics-web-api](../wiki/v2-dynamics-web-api) / RetrieveMultipleResponse

# Interface: RetrieveMultipleResponse\<TValue\>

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
| <a id="odatadeltalink"></a> `@odata.deltaLink?` | `string` | - | - |
| <a id="odatanextlink"></a> `@odata.nextLink?` | `string` | - | - |
| <a id="odatacontext-1"></a> `oDataContext?` | `string` | - | [`MultipleResponse`](../wiki/Interface.MultipleResponse).[`oDataContext`](../wiki/Interface.MultipleResponse#odatacontext-1) |
| <a id="odatacount-1"></a> `oDataCount?` | `number` | - | [`MultipleResponse`](../wiki/Interface.MultipleResponse).[`oDataCount`](../wiki/Interface.MultipleResponse#odatacount-1) |
| <a id="odatadeltalink-1"></a> `oDataDeltaLink?` | `string` | @odata.deltaLink value | - |
| <a id="odatanextlink-1"></a> `oDataNextLink?` | `string` | @odata.nextLink value | - |
| <a id="value"></a> `value` | `TValue`[] | Multiple respone entities | [`MultipleResponse`](../wiki/Interface.MultipleResponse).[`value`](../wiki/Interface.MultipleResponse#value) |
