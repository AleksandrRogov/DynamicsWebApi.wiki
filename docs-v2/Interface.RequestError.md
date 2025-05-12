[dynamics-web-api](../wiki/v2-dynamics-web-api) / RequestError

# Interface: RequestError

Callback with an acquired token called by DynamicsWebApi; "token" argument can be a string or an object with a property {accessToken: <token>}

## Extends

- `Error`

## Properties

| Property | Type | Description | Overrides |
| ------ | ------ | ------ | ------ |
| <a id="code"></a> `code?` | `string` | This code is not related to the http status code and is frequently empty | - |
| <a id="headers"></a> `headers?` | `any` | HTTP Response headers | - |
| <a id="innererror"></a> `innererror?` | `object` | Details about an error | - |
| `innererror.message?` | `string` | A message describing the error, this is frequently the same as the outer message | - |
| `innererror.stacktrace?` | `string` | Details from the server about where the error occurred | - |
| `innererror.type?` | `string` | Microsoft.Crm.CrmHttpException | - |
| <a id="message"></a> `message` | `string` | A message describing the error | `Error.message` |
| <a id="name"></a> `name` | `string` | The name of the error | `Error.name` |
| <a id="status"></a> `status?` | `number` | HTTP status code | - |
| <a id="statustext"></a> `statusText?` | `string` | HTTP status text. Frequently empty | - |
