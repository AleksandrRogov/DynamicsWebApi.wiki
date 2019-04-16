---
id: api-interfaces-dynamicswebapi.request
title: Request
sidebar_label: Request
---

[dynamics-web-api](api-readme.md) > [DynamicsWebApi](api-classes-dynamicswebapi.md) > [Request](api-interfaces-dynamicswebapi.request.md)

## Interface

## Hierarchy

**Request**

↳  [CRUDRequest](api-interfaces-dynamicswebapi.crudrequest.md)

↳  [RetrieveMultipleRequest](api-interfaces-dynamicswebapi.retrievemultiplerequest.md)

### Properties

* [async](api-interfaces-dynamicswebapi.request.md#async)
* [collection](api-interfaces-dynamicswebapi.request.md#collection)
* [impersonate](api-interfaces-dynamicswebapi.request.md#impersonate)
* [noCache](api-interfaces-dynamicswebapi.request.md#nocache)
* [token](api-interfaces-dynamicswebapi.request.md#token)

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
<a id="impersonate"></a>

### `<Optional>` impersonate

**● impersonate**: *`string`*

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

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

