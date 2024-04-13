# Interface: FetchXmlResponse<T\>

## Type parameters

| Name |
| :------ |
| `T` |

## Hierarchy

- [`MultipleResponse`](../wiki/MultipleResponse)<`T`\>

  ↳ **`FetchXmlResponse`**

## Table of contents

### Properties

- [@Microsoft.Dynamics.CRM.totalrecordcount](../wiki/FetchXmlResponse#@microsoft.dynamics.crm.totalrecordcount)
- [@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded](../wiki/FetchXmlResponse#@microsoft.dynamics.crm.totalrecordcountlimitexceeded)
- [@odata.context](../wiki/FetchXmlResponse#@odata.context)
- [@odata.count](../wiki/FetchXmlResponse#@odata.count)
- [PagingInfo](../wiki/FetchXmlResponse#paginginfo)
- [oDataContext](../wiki/FetchXmlResponse#odatacontext)
- [oDataCount](../wiki/FetchXmlResponse#odatacount)
- [value](../wiki/FetchXmlResponse#value)

## Properties

### @Microsoft.Dynamics.CRM.totalrecordcount

• `Optional` **@Microsoft.Dynamics.CRM.totalrecordcount**: `number`

___

### @Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded

• `Optional` **@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded**: `boolean`

___

### @odata.context

• `Optional` **@odata.context**: `number`

#### Inherited from

[MultipleResponse](../wiki/MultipleResponse).[@odata.context](../wiki/MultipleResponse#@odata.context)

___

### @odata.count

• `Optional` **@odata.count**: `number`

#### Inherited from

[MultipleResponse](../wiki/MultipleResponse).[@odata.count](../wiki/MultipleResponse#@odata.count)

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

[MultipleResponse](../wiki/MultipleResponse).[oDataContext](../wiki/MultipleResponse#odatacontext)

___

### oDataCount

• `Optional` **oDataCount**: `number`

#### Inherited from

[MultipleResponse](../wiki/MultipleResponse).[oDataCount](../wiki/MultipleResponse#odatacount)

___

### value

• **value**: `T`[]

Multiple respone entities

#### Inherited from

[MultipleResponse](../wiki/MultipleResponse).[value](../wiki/MultipleResponse#value)
