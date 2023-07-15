# Interface: RetrieveMultipleResponse<T\>

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).RetrieveMultipleResponse

## Type parameters

| Name |
| :------ |
| `T` |

## Hierarchy

- [`MultipleResponse`](../wiki/v1-DynamicsWebApi.MultipleResponse)<`T`\>

  ↳ **`RetrieveMultipleResponse`**

## Table of contents

### Properties

- [@Microsoft.Dynamics.CRM.totalrecordcount](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse#@microsoft.dynamics.crm.totalrecordcount)
- [@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse#@microsoft.dynamics.crm.totalrecordcountlimitexceeded)
- [oDataContext](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse#odatacontext)
- [oDataCount](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse#odatacount)
- [oDataDeltaLink](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse#odatadeltalink)
- [oDataNextLink](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse#odatanextlink)
- [value](../wiki/v1-DynamicsWebApi.RetrieveMultipleResponse#value)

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

[MultipleResponse](../wiki/v1-DynamicsWebApi.MultipleResponse).[oDataContext](../wiki/v1-DynamicsWebApi.MultipleResponse#odatacontext)

___

### oDataCount

• `Optional` **oDataCount**: `number`

#### Inherited from

[MultipleResponse](../wiki/v1-DynamicsWebApi.MultipleResponse).[oDataCount](../wiki/v1-DynamicsWebApi.MultipleResponse#odatacount)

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

• **value**: `T`[]

Multiple respone entities

#### Inherited from

[MultipleResponse](../wiki/v1-DynamicsWebApi.MultipleResponse).[value](../wiki/v1-DynamicsWebApi.MultipleResponse#value)
