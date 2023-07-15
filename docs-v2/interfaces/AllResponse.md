[dynamics-web-api](../v2-dynamics-web-api.md) / AllResponse

# Interface: AllResponse<T\>

## Type parameters

| Name |
| :------ |
| `T` |

## Hierarchy

- [`MultipleResponse`](MultipleResponse.md)<`T`\>

  ↳ **`AllResponse`**

## Table of contents

### Properties

- [oDataContext](AllResponse.md#odatacontext)
- [oDataCount](AllResponse.md#odatacount)
- [oDataDeltaLink](AllResponse.md#odatadeltalink)
- [value](AllResponse.md#value)

## Properties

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

### value

• **value**: `T`[]

Multiple respone entities

#### Inherited from

[MultipleResponse](MultipleResponse.md).[value](MultipleResponse.md#value)
