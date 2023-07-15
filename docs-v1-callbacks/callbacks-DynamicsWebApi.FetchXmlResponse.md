# Interface: FetchXmlResponse<T\>

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).FetchXmlResponse

## Type parameters

| Name |
| :------ |
| `T` |

## Hierarchy

- [`MultipleResponse`](../wiki/callbacks-DynamicsWebApi.MultipleResponse)<`T`\>

  ↳ **`FetchXmlResponse`**

## Table of contents

### Properties

- [@Microsoft.Dynamics.CRM.totalrecordcount](../wiki/callbacks-DynamicsWebApi.FetchXmlResponse#@microsoft.dynamics.crm.totalrecordcount)
- [@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded](../wiki/callbacks-DynamicsWebApi.FetchXmlResponse#@microsoft.dynamics.crm.totalrecordcountlimitexceeded)
- [PagingInfo](../wiki/callbacks-DynamicsWebApi.FetchXmlResponse#paginginfo)
- [oDataContext](../wiki/callbacks-DynamicsWebApi.FetchXmlResponse#odatacontext)
- [oDataCount](../wiki/callbacks-DynamicsWebApi.FetchXmlResponse#odatacount)
- [value](../wiki/callbacks-DynamicsWebApi.FetchXmlResponse#value)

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

[MultipleResponse](../wiki/callbacks-DynamicsWebApi.MultipleResponse).[oDataContext](../wiki/callbacks-DynamicsWebApi.MultipleResponse#odatacontext)

___

### oDataCount

• `Optional` **oDataCount**: `number`

#### Inherited from

[MultipleResponse](../wiki/callbacks-DynamicsWebApi.MultipleResponse).[oDataCount](../wiki/callbacks-DynamicsWebApi.MultipleResponse#odatacount)

___

### value

• `Optional` **value**: `T`[]

Multiple respone entities

#### Inherited from

[MultipleResponse](../wiki/callbacks-DynamicsWebApi.MultipleResponse).[value](../wiki/callbacks-DynamicsWebApi.MultipleResponse#value)
