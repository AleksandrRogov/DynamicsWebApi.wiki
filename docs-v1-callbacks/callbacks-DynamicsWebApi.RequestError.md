# Interface: RequestError

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).RequestError

## Table of contents

### Properties

- [code](../wiki/callbacks-DynamicsWebApi.RequestError#code)
- [headers](../wiki/callbacks-DynamicsWebApi.RequestError#headers)
- [innererror](../wiki/callbacks-DynamicsWebApi.RequestError#innererror)
- [message](../wiki/callbacks-DynamicsWebApi.RequestError#message)
- [status](../wiki/callbacks-DynamicsWebApi.RequestError#status)
- [statusText](../wiki/callbacks-DynamicsWebApi.RequestError#statustext)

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

___

### status

• `Optional` **status**: `number`

HTTP status code

___

### statusText

• `Optional` **statusText**: `string`

HTTP status text. Frequently empty
