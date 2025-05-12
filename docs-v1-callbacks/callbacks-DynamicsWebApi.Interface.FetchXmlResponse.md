[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / FetchXmlResponse

# Interface: FetchXmlResponse\<T\>

## Extends

- [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse)\<`T`\>

## Type Parameters

### T

`T`

## Properties

### @Microsoft.Dynamics.CRM.totalrecordcount?

> `optional` **totalrecordcount**: `number`

***

### @Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded?

> `optional` **totalrecordcountlimitexceeded**: `boolean`

***

### oDataContext?

> `optional` **oDataContext**: `string`

#### Inherited from

[`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse).[`oDataContext`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse#odatacontext)

***

### oDataCount?

> `optional` **oDataCount**: `number`

#### Inherited from

[`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse).[`oDataCount`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse#odatacount)

***

### PagingInfo?

> `optional` **PagingInfo**: `object`

Paging information

#### cookie?

> `optional` **cookie**: `string`

Next page cookie

#### nextPage?

> `optional` **nextPage**: `number`

Number of the next page

***

### value?

> `optional` **value**: `T`[]

Multiple respone entities

#### Inherited from

[`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse).[`value`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse#value)
