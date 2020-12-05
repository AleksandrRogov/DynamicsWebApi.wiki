---
id: api-interfaces-dynamicswebapi.downloadrequest
title: DownloadRequest
sidebar_label: DownloadRequest
---

[dynamics-web-api](callbacks-api-readme) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi) > [DownloadRequest](callbacks-api-interfaces-dynamicswebapi.downloadrequest)

## Interface

## Hierarchy

↳  [CRUDRequest](callbacks-api-interfaces-dynamicswebapi.crudrequest)

**↳ DownloadRequest**

### Properties

* [async](callbacks-api-interfaces-dynamicswebapi.downloadrequest#async)
* [collection](callbacks-api-interfaces-dynamicswebapi.downloadrequest#collection)
* [fieldName](callbacks-api-interfaces-dynamicswebapi.downloadrequest#fieldname)
* [id](callbacks-api-interfaces-dynamicswebapi.downloadrequest#id)
* [impersonate](callbacks-api-interfaces-dynamicswebapi.downloadrequest#impersonate)
* [impersonateAAD](callbacks-api-interfaces-dynamicswebapi.downloadrequest#impersonateaad)
* [key](callbacks-api-interfaces-dynamicswebapi.downloadrequest#key)
* [noCache](callbacks-api-interfaces-dynamicswebapi.downloadrequest#nocache)
* [timeout](callbacks-api-interfaces-dynamicswebapi.downloadrequest#timeout)
* [token](callbacks-api-interfaces-dynamicswebapi.downloadrequest#token)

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
<a id="fieldname"></a>

###  fieldName

**● fieldName**: *`string`*

File Field Name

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
<a id="impersonateaad"></a>

### `<Optional>` impersonateAAD

**● impersonateAAD**: *`string`*

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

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

