[dynamics-web-api-wiki](../wiki/v1-v1-dynamics-web-api) / [DynamicsWebApi](../wiki/v1-Namespace.DynamicsWebApi) / RetrieveMultipleResponse

# Interface: RetrieveMultipleResponse\<T\>

## Extends

- [`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse)\<`T`\>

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

[`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse).[`oDataContext`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse#odatacontext)

***

### oDataCount?

> `optional` **oDataCount**: `number`

#### Inherited from

[`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse).[`oDataCount`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse#odatacount)

***

### oDataDeltaLink?

> `optional` **oDataDeltaLink**: `string`

@odata.deltaLink value

***

### oDataNextLink?

> `optional` **oDataNextLink**: `string`

@odata.nextLink value

***

### value

> **value**: `T`[]

Multiple respone entities

#### Inherited from

[`MultipleResponse`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse).[`value`](../wiki/v1-DynamicsWebApi.Interface.MultipleResponse#value)
