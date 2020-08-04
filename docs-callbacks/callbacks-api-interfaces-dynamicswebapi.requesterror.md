---
id: api-interfaces-dynamicswebapi.requesterror
title: RequestError
sidebar_label: RequestError
---

[dynamics-web-api](callbacks-api-readme) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi) > [RequestError](callbacks-api-interfaces-dynamicswebapi.requesterror)

## Interface

## Hierarchy

**RequestError**

### Properties

* [code](callbacks-api-interfaces-dynamicswebapi.requesterror#code)
* [headers](callbacks-api-interfaces-dynamicswebapi.requesterror#headers)
* [innererror](callbacks-api-interfaces-dynamicswebapi.requesterror#innererror)
* [message](callbacks-api-interfaces-dynamicswebapi.requesterror#message-1)
* [status](callbacks-api-interfaces-dynamicswebapi.requesterror#status)
* [statusText](callbacks-api-interfaces-dynamicswebapi.requesterror#statustext)

---

## Properties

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

