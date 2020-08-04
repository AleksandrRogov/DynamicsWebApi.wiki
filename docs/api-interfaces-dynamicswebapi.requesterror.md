---
id: api-interfaces-dynamicswebapi.requesterror
title: RequestError
sidebar_label: RequestError
---

[dynamics-web-api](api-readme) > [DynamicsWebApi](api-classes-dynamicswebapi) > [RequestError](api-interfaces-dynamicswebapi.requesterror)

## Interface

## Hierarchy

 `Error`

**↳ RequestError**

### Properties

* [Error](api-interfaces-dynamicswebapi.requesterror#error)
* [code](api-interfaces-dynamicswebapi.requesterror#code)
* [headers](api-interfaces-dynamicswebapi.requesterror#headers)
* [innererror](api-interfaces-dynamicswebapi.requesterror#innererror)
* [message](api-interfaces-dynamicswebapi.requesterror#message-1)
* [name](api-interfaces-dynamicswebapi.requesterror#name)
* [stack](api-interfaces-dynamicswebapi.requesterror#stack)
* [status](api-interfaces-dynamicswebapi.requesterror#status)
* [statusText](api-interfaces-dynamicswebapi.requesterror#statustext)

---

## Properties

<a id="error"></a>

###  Error

**● Error**: *`ErrorConstructor`*

___
<a id="code"></a>

### `<Optional>` code

**● code**: *`string`*

This code is not related to the http status code and is frequently empty

___
<a id="headers"></a>

### `<Optional>` headers

**● headers**: *`any`*

HTTP Response headers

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
<a id="name"></a>

###  name

**● name**: *`string`*

___
<a id="stack"></a>

### `<Optional>` stack

**● stack**: *`string`*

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

