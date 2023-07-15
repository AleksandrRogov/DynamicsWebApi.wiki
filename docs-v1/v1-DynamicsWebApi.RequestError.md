# Interface: RequestError

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).RequestError

## Hierarchy

- `Error`

  ↳ **`RequestError`**

## Table of contents

### Properties

- [code](../wiki/v1-DynamicsWebApi.RequestError#code)
- [headers](../wiki/v1-DynamicsWebApi.RequestError#headers)
- [innererror](../wiki/v1-DynamicsWebApi.RequestError#innererror)
- [message](../wiki/v1-DynamicsWebApi.RequestError#message)
- [status](../wiki/v1-DynamicsWebApi.RequestError#status)
- [statusText](../wiki/v1-DynamicsWebApi.RequestError#statustext)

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

### status

• `Optional` **status**: `number`

HTTP status code

___

### statusText

• `Optional` **statusText**: `string`

HTTP status text. Frequently empty
