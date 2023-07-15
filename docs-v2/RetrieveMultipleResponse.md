# Interface: RetrieveMultipleResponse<T\>

## Type parameters

| Name |
| :------ |
| `T` |

## Hierarchy

- [`MultipleResponse`](../wiki/MultipleResponse)<`T`\>

  ↳ **`RetrieveMultipleResponse`**

## Table of contents

### Properties

- [@Microsoft.Dynamics.CRM.totalrecordcount](../wiki/RetrieveMultipleResponse#@microsoft.dynamics.crm.totalrecordcount)
- [@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded](../wiki/RetrieveMultipleResponse#@microsoft.dynamics.crm.totalrecordcountlimitexceeded)
- [oDataContext](../wiki/RetrieveMultipleResponse#odatacontext)
- [oDataCount](../wiki/RetrieveMultipleResponse#odatacount)
- [oDataDeltaLink](../wiki/RetrieveMultipleResponse#odatadeltalink)
- [oDataNextLink](../wiki/RetrieveMultipleResponse#odatanextlink)
- [value](../wiki/RetrieveMultipleResponse#value)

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

[MultipleResponse](../wiki/MultipleResponse).[oDataContext](../wiki/MultipleResponse#odatacontext)

___

### oDataCount

• `Optional` **oDataCount**: `number`

#### Inherited from

[MultipleResponse](../wiki/MultipleResponse).[oDataCount](../wiki/MultipleResponse#odatacount)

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

[MultipleResponse](../wiki/MultipleResponse).[value](../wiki/MultipleResponse#value)
