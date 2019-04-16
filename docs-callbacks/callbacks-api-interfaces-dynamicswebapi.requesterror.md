---
id: api-interfaces-dynamicswebapi.requesterror
title: RequestError
sidebar_label: RequestError
---

[dynamics-web-api](callbacks-api-readme.md) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi.md) > [RequestError](callbacks-api-interfaces-dynamicswebapi.requesterror.md)

## Interface

## Hierarchy

**RequestError**

### Properties

* [code](callbacks-api-interfaces-dynamicswebapi.requesterror.md#code)
* [innererror](callbacks-api-interfaces-dynamicswebapi.requesterror.md#innererror)
* [message](callbacks-api-interfaces-dynamicswebapi.requesterror.md#message-1)
* [status](callbacks-api-interfaces-dynamicswebapi.requesterror.md#status)
* [statusText](callbacks-api-interfaces-dynamicswebapi.requesterror.md#statustext)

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

