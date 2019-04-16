[dynamics-web-api](../README.md) > [DynamicsWebApi](../classes/dynamicswebapi.md) > [RequestError](../interfaces/dynamicswebapi.requesterror.md)

# Interface: RequestError

## Hierarchy

**RequestError**

## Index

### Properties

* [code](dynamicswebapi.requesterror.md#code)
* [innererror](dynamicswebapi.requesterror.md#innererror)
* [message](dynamicswebapi.requesterror.md#message-1)
* [status](dynamicswebapi.requesterror.md#status)
* [statusText](dynamicswebapi.requesterror.md#statustext)

---

## Properties

<a id="code"></a>

### `<Optional>` code

**● code**: *`string`*

This code is not related to the http status code and is frequently empty

___
<a id="innererror"></a>

### `<Optional>` innererror

**● innererror**: *`object`*

Details about an error

#### Type declaration

`Optional`  message: `string`

A message describing the error, this is frequently the same as the outer message

`Optional`  stacktrace: `string`

Details from the server about where the error occurred

`Optional`  type: `string`

Microsoft.Crm.CrmHttpException

___
<a id="message-1"></a>

###  message

**● message**: *`string`*

A message describing the error

___
<a id="status"></a>

### `<Optional>` status

**● status**: *`number`*

HTTP status code

___
<a id="statustext"></a>

### `<Optional>` statusText

**● statusText**: *`string`*

HTTP status text. Frequently empty

___

