# Interface: RequestError

Callback with an acquired token called by DynamicsWebApi; "token" argument can be a string or an object with a property {accessToken: <token>}

## Hierarchy

- `Error`

  ↳ **`RequestError`**

## Table of contents

### Properties

- [code](../wiki/RequestError#code)
- [headers](../wiki/RequestError#headers)
- [innererror](../wiki/RequestError#innererror)
- [message](../wiki/RequestError#message)
- [name](../wiki/RequestError#name)
- [status](../wiki/RequestError#status)
- [statusText](../wiki/RequestError#statustext)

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
