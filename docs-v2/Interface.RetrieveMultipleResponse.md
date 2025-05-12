[dynamics-web-api](../wiki/v2-dynamics-web-api) / RetrieveMultipleResponse

# Interface: RetrieveMultipleResponse\<TValue\>

## Extends

- [`MultipleResponse`](../wiki/Interface.MultipleResponse)\<`TValue`\>

## Type Parameters

### TValue

`TValue`

## Properties

### @Microsoft.Dynamics.CRM.totalrecordcount?

> `optional` **totalrecordcount**: `number`

***

### @Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded?

> `optional` **totalrecordcountlimitexceeded**: `boolean`

***

### @odata.context?

> `optional` **context**: `number`

#### Inherited from

[`MultipleResponse`](../wiki/Interface.MultipleResponse).[`@odata.context`](../wiki/Interface.MultipleResponse#odatacontext)

***

### @odata.count?

> `optional` **count**: `number`

#### Inherited from

[`MultipleResponse`](../wiki/Interface.MultipleResponse).[`@odata.count`](../wiki/Interface.MultipleResponse#odatacount)

***

### @odata.deltaLink?

> `optional` **deltaLink**: `string`

***

### @odata.nextLink?

> `optional` **nextLink**: `string`

***

### oDataContext?

> `optional` **oDataContext**: `string`

#### Inherited from

[`MultipleResponse`](../wiki/Interface.MultipleResponse).[`oDataContext`](../wiki/Interface.MultipleResponse#odatacontext-1)

***

### oDataCount?

> `optional` **oDataCount**: `number`

#### Inherited from

[`MultipleResponse`](../wiki/Interface.MultipleResponse).[`oDataCount`](../wiki/Interface.MultipleResponse#odatacount-1)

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

> **value**: `TValue`[]

Multiple respone entities

#### Inherited from

[`MultipleResponse`](../wiki/Interface.MultipleResponse).[`value`](../wiki/Interface.MultipleResponse#value)
