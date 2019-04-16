---
id: api-interfaces-dynamicswebapi.deleterequest
title: DeleteRequest
sidebar_label: DeleteRequest
---

[dynamics-web-api](api-readme.md) > [DynamicsWebApi](api-classes-dynamicswebapi.md) > [DeleteRequest](api-interfaces-dynamicswebapi.deleterequest.md)

## Interface

## Hierarchy

↳  [CRUDRequest](api-interfaces-dynamicswebapi.crudrequest.md)

**↳ DeleteRequest**

### Properties

* [async](api-interfaces-dynamicswebapi.deleterequest.md#async)
* [collection](api-interfaces-dynamicswebapi.deleterequest.md#collection)
* [id](api-interfaces-dynamicswebapi.deleterequest.md#id)
* [ifmatch](api-interfaces-dynamicswebapi.deleterequest.md#ifmatch)
* [impersonate](api-interfaces-dynamicswebapi.deleterequest.md#impersonate)
* [key](api-interfaces-dynamicswebapi.deleterequest.md#key)
* [noCache](api-interfaces-dynamicswebapi.deleterequest.md#nocache)
* [token](api-interfaces-dynamicswebapi.deleterequest.md#token)

---

## Properties

<a id="async"></a>

### `<Optional>` async

**● async**: *`boolean`*

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

___
<a id="collection"></a>

### `<Optional>` collection

**● collection**: *`string`*

The name of the Entity Collection or Entity Logical name.

___
<a id="id"></a>

### `<Optional>` id

**● id**: *`string`*

DEPRECATED Use "key" instead. A String representing the Primary Key(GUID) of the record.

___
<a id="ifmatch"></a>

### `<Optional>` ifmatch

**● ifmatch**: *`string`*

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

___
<a id="impersonate"></a>

### `<Optional>` impersonate

**● impersonate**: *`string`*

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

___
<a id="key"></a>

### `<Optional>` key

**● key**: *`string`*

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

___
<a id="nocache"></a>

### `<Optional>` noCache

**● noCache**: *`boolean`*

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

___
<a id="token"></a>

### `<Optional>` token

**● token**: *`string`*

Authorization Token. If set, onTokenRefresh will not be called.

___

