[dynamics-web-api](../wiki/v2-dynamics-web-api) / RequestError

# Interface: RequestError

Callback with an acquired token called by DynamicsWebApi; "token" argument can be a string or an object with a property {accessToken: <token>}

## Extends

- `Error`

## Properties

### code?

> `optional` **code**: `string`

This code is not related to the http status code and is frequently empty

***

### headers?

> `optional` **headers**: `any`

HTTP Response headers

***

### innererror?

> `optional` **innererror**: `object`

Details about an error

#### message?

> `optional` **message**: `string`

A message describing the error, this is frequently the same as the outer message

#### stacktrace?

> `optional` **stacktrace**: `string`

Details from the server about where the error occurred

#### type?

> `optional` **type**: `string`

Microsoft.Crm.CrmHttpException

***

### message

> **message**: `string`

A message describing the error

#### Overrides

`Error.message`

***

### name

> **name**: `string`

The name of the error

#### Overrides

`Error.name`

***

### status?

> `optional` **status**: `number`

HTTP status code

***

### statusText?

> `optional` **statusText**: `string`

HTTP status text. Frequently empty
