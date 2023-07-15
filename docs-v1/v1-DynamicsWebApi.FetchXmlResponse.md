# Interface: FetchXmlResponse<T\>

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).FetchXmlResponse

## Type parameters

| Name |
| :------ |
| `T` |

## Hierarchy

- [`MultipleResponse`](../wiki/v1-DynamicsWebApi.MultipleResponse)<`T`\>

  ↳ **`FetchXmlResponse`**

## Table of contents

### Properties

- [@Microsoft.Dynamics.CRM.totalrecordcount](../wiki/v1-DynamicsWebApi.FetchXmlResponse#@microsoft.dynamics.crm.totalrecordcount)
- [@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded](../wiki/v1-DynamicsWebApi.FetchXmlResponse#@microsoft.dynamics.crm.totalrecordcountlimitexceeded)
- [PagingInfo](../wiki/v1-DynamicsWebApi.FetchXmlResponse#paginginfo)
- [oDataContext](../wiki/v1-DynamicsWebApi.FetchXmlResponse#odatacontext)
- [oDataCount](../wiki/v1-DynamicsWebApi.FetchXmlResponse#odatacount)
- [value](../wiki/v1-DynamicsWebApi.FetchXmlResponse#value)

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

[MultipleResponse](../wiki/v1-DynamicsWebApi.MultipleResponse).[oDataContext](../wiki/v1-DynamicsWebApi.MultipleResponse#odatacontext)

___

### oDataCount

• `Optional` **oDataCount**: `number`

#### Inherited from

[MultipleResponse](../wiki/v1-DynamicsWebApi.MultipleResponse).[oDataCount](../wiki/v1-DynamicsWebApi.MultipleResponse#odatacount)

___

### value

• **value**: `T`[]

Multiple respone entities

#### Inherited from

[MultipleResponse](../wiki/v1-DynamicsWebApi.MultipleResponse).[value](../wiki/v1-DynamicsWebApi.MultipleResponse#value)
