[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / RetrieveMultipleResponse

# Interface: RetrieveMultipleResponse\<T\>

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

### oDataDeltaLink?

> `optional` **oDataDeltaLink**: `string`

@odata.deltaLink value

***

### oDataNextLink?

> `optional` **oDataNextLink**: `string`

@odata.nextLink value

***

### value?

> `optional` **value**: `T`[]

Multiple respone entities

#### Inherited from

[`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse).[`value`](../wiki/callbacks-DynamicsWebApi.Interface.MultipleResponse#value)
