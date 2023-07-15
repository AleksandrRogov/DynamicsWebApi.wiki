[dynamics-web-api](../v2-dynamics-web-api.md) / RequestError

# Interface: RequestError

Callback with an acquired token called by DynamicsWebApi; "token" argument can be a string or an object with a property {accessToken: <token>}

## Hierarchy

- `Error`

  ↳ **`RequestError`**

## Table of contents

### Properties

- [code](RequestError.md#code)
- [headers](RequestError.md#headers)
- [innererror](RequestError.md#innererror)
- [message](RequestError.md#message)
- [name](RequestError.md#name)
- [status](RequestError.md#status)
- [statusText](RequestError.md#statustext)

## Properties

### code

• `Optional` **code**: `string`

This code is not related to the http status code and is frequently empty

___

### headers

• `Optional` **headers**: `any`

HTTP Response headers

___

### innererror

• `Optional` **innererror**: `Object`

Details about an error

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `message?` | `string` | A message describing the error, this is frequently the same as the outer message |
| `stacktrace?` | `string` | Details from the server about where the error occurred |
| `type?` | `string` | Microsoft.Crm.CrmHttpException |

___

### message

• **message**: `string`

A message describing the error

#### Overrides

Error.message

___

### name

• **name**: `string`

The name of the error

#### Overrides

Error.name

___

### status

• `Optional` **status**: `number`

HTTP status code

___

### statusText

• `Optional` **statusText**: `string`

HTTP status text. Frequently empty
