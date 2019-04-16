---
id: api-interfaces-dynamicswebapi.crudrequest
title: CRUDRequest
sidebar_label: CRUDRequest
---

[dynamics-web-api](callbacks-api-readme.md) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi.md) > [CRUDRequest](callbacks-api-interfaces-dynamicswebapi.crudrequest.md)

## Interface

## Hierarchy

 [Request](callbacks-api-interfaces-dynamicswebapi.request.md)

**↳ CRUDRequest**

↳  [CreateRequest](callbacks-api-interfaces-dynamicswebapi.createrequest.md)

↳  [UpdateRequestBase](callbacks-api-interfaces-dynamicswebapi.updaterequestbase.md)

↳  [DeleteRequest](callbacks-api-interfaces-dynamicswebapi.deleterequest.md)

↳  [RetrieveRequest](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md)

### Properties

* [async](callbacks-api-interfaces-dynamicswebapi.crudrequest.md#async)
* [collection](callbacks-api-interfaces-dynamicswebapi.crudrequest.md#collection)
* [id](callbacks-api-interfaces-dynamicswebapi.crudrequest.md#id)
* [impersonate](callbacks-api-interfaces-dynamicswebapi.crudrequest.md#impersonate)
* [key](callbacks-api-interfaces-dynamicswebapi.crudrequest.md#key)
* [noCache](callbacks-api-interfaces-dynamicswebapi.crudrequest.md#nocache)
* [token](callbacks-api-interfaces-dynamicswebapi.crudrequest.md#token)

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

