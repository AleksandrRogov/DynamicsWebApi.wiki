---
id: api-interfaces-dynamicswebapi.request
title: Request
sidebar_label: Request
---

[dynamics-web-api](api-readme) > [DynamicsWebApi](api-classes-dynamicswebapi) > [Request](api-interfaces-dynamicswebapi.request)

## Interface

## Hierarchy

 [RequestBase](api-interfaces-dynamicswebapi.requestbase)

**↳ Request**

↳  [CRUDRequest](api-interfaces-dynamicswebapi.crudrequest)

↳  [RetrieveMultipleRequest](api-interfaces-dynamicswebapi.retrievemultiplerequest)

### Properties

* [async](api-interfaces-dynamicswebapi.request#async)
* [collection](api-interfaces-dynamicswebapi.request#collection)
* [impersonate](api-interfaces-dynamicswebapi.request#impersonate)
* [impersonateAAD](api-interfaces-dynamicswebapi.request#impersonateaad)
* [noCache](api-interfaces-dynamicswebapi.request#nocache)
* [timeout](api-interfaces-dynamicswebapi.request#timeout)
* [token](api-interfaces-dynamicswebapi.request#token)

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
<a id="impersonateaad"></a>

### `<Optional>` impersonateAAD

**● impersonateAAD**: *`string`*

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

___
<a id="nocache"></a>

### `<Optional>` noCache

**● noCache**: *`boolean`*

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

___
<a id="timeout"></a>

### `<Optional>` timeout

**● timeout**: *`number`*

Sets a number of milliseconds before a request times out.

___
<a id="token"></a>

### `<Optional>` token

**● token**: *`string`*

Authorization Token. If set, onTokenRefresh will not be called.

___

