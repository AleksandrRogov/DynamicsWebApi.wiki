[dynamics-web-api](../v2-dynamics-web-api.md) / FetchXmlResponse

# Interface: FetchXmlResponse<T\>

## Type parameters

| Name |
| :------ |
| `T` |

## Hierarchy

- [`MultipleResponse`](MultipleResponse.md)<`T`\>

  ↳ **`FetchXmlResponse`**

## Table of contents

### Properties

- [@Microsoft.Dynamics.CRM.totalrecordcount](FetchXmlResponse.md#@microsoft.dynamics.crm.totalrecordcount)
- [@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded](FetchXmlResponse.md#@microsoft.dynamics.crm.totalrecordcountlimitexceeded)
- [PagingInfo](FetchXmlResponse.md#paginginfo)
- [oDataContext](FetchXmlResponse.md#odatacontext)
- [oDataCount](FetchXmlResponse.md#odatacount)
- [value](FetchXmlResponse.md#value)

## Properties

### @Microsoft.Dynamics.CRM.totalrecordcount

• `Optional` **@Microsoft.Dynamics.CRM.totalrecordcount**: `number`

___

### @Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded

• `Optional` **@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded**: `boolean`

___

### PagingInfo

• `Optional` **PagingInfo**: `Object`

Paging information

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `cookie?` | `string` | Next page cookie |
| `nextPage?` | `number` | Number of the next page |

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

### value

• **value**: `T`[]

Multiple respone entities

#### Inherited from

[MultipleResponse](MultipleResponse.md).[value](MultipleResponse.md#value)
