[dynamics-web-api](../v2-dynamics-web-api.md) / RetrieveMultipleResponse

# Interface: RetrieveMultipleResponse<T\>

## Type parameters

| Name |
| :------ |
| `T` |

## Hierarchy

- [`MultipleResponse`](MultipleResponse.md)<`T`\>

  ↳ **`RetrieveMultipleResponse`**

## Table of contents

### Properties

- [@Microsoft.Dynamics.CRM.totalrecordcount](RetrieveMultipleResponse.md#@microsoft.dynamics.crm.totalrecordcount)
- [@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded](RetrieveMultipleResponse.md#@microsoft.dynamics.crm.totalrecordcountlimitexceeded)
- [oDataContext](RetrieveMultipleResponse.md#odatacontext)
- [oDataCount](RetrieveMultipleResponse.md#odatacount)
- [oDataDeltaLink](RetrieveMultipleResponse.md#odatadeltalink)
- [oDataNextLink](RetrieveMultipleResponse.md#odatanextlink)
- [value](RetrieveMultipleResponse.md#value)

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

[MultipleResponse](MultipleResponse.md).[oDataContext](MultipleResponse.md#odatacontext)

___

### oDataCount

• `Optional` **oDataCount**: `number`

#### Inherited from

[MultipleResponse](MultipleResponse.md).[oDataCount](MultipleResponse.md#odatacount)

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

[MultipleResponse](MultipleResponse.md).[value](MultipleResponse.md#value)
