# Interface: RetrieveMultipleResponse<T\>

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).RetrieveMultipleResponse

## Type parameters

| Name |
| :------ |
| `T` |

## Hierarchy

- [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.MultipleResponse)<`T`\>

  ↳ **`RetrieveMultipleResponse`**

## Table of contents

### Properties

- [@Microsoft.Dynamics.CRM.totalrecordcount](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse#@microsoft.dynamics.crm.totalrecordcount)
- [@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse#@microsoft.dynamics.crm.totalrecordcountlimitexceeded)
- [oDataContext](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse#odatacontext)
- [oDataCount](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse#odatacount)
- [oDataDeltaLink](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse#odatadeltalink)
- [oDataNextLink](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse#odatanextlink)
- [value](../wiki/callbacks-DynamicsWebApi.RetrieveMultipleResponse#value)

## Properties

### @Microsoft.Dynamics.CRM.totalrecordcount

• `Optional` **@Microsoft.Dynamics.CRM.totalrecordcount**: `number`

___

### @Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded

• `Optional` **@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded**: `boolean`

___

### oDataContext

• `Optional` **oDataContext**: `string`

#### Inherited from

[MultipleResponse](../wiki/callbacks-DynamicsWebApi.MultipleResponse).[oDataContext](../wiki/callbacks-DynamicsWebApi.MultipleResponse#odatacontext)

___

### oDataCount

• `Optional` **oDataCount**: `number`

#### Inherited from

[MultipleResponse](../wiki/callbacks-DynamicsWebApi.MultipleResponse).[oDataCount](../wiki/callbacks-DynamicsWebApi.MultipleResponse#odatacount)

___

### oDataDeltaLink

• `Optional` **oDataDeltaLink**: `string`

@odata.deltaLink value

___

### oDataNextLink

• `Optional` **oDataNextLink**: `string`

@odata.nextLink value

___

### value

• `Optional` **value**: `T`[]

Multiple respone entities

#### Inherited from

[MultipleResponse](../wiki/callbacks-DynamicsWebApi.MultipleResponse).[value](../wiki/callbacks-DynamicsWebApi.MultipleResponse#value)
