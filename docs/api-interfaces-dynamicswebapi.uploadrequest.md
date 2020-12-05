---
id: api-interfaces-dynamicswebapi.uploadrequest
title: UploadRequest
sidebar_label: UploadRequest
---

[dynamics-web-api](api-readme) > [DynamicsWebApi](api-classes-dynamicswebapi) > [UploadRequest](api-interfaces-dynamicswebapi.uploadrequest)

## Interface

## Hierarchy

↳  [CRUDRequest](api-interfaces-dynamicswebapi.crudrequest)

**↳ UploadRequest**

### Properties

* [async](api-interfaces-dynamicswebapi.uploadrequest#async)
* [collection](api-interfaces-dynamicswebapi.uploadrequest#collection)
* [data](api-interfaces-dynamicswebapi.uploadrequest#data)
* [fieldName](api-interfaces-dynamicswebapi.uploadrequest#fieldname)
* [fileName](api-interfaces-dynamicswebapi.uploadrequest#filename)
* [id](api-interfaces-dynamicswebapi.uploadrequest#id)
* [impersonate](api-interfaces-dynamicswebapi.uploadrequest#impersonate)
* [impersonateAAD](api-interfaces-dynamicswebapi.uploadrequest#impersonateaad)
* [key](api-interfaces-dynamicswebapi.uploadrequest#key)
* [noCache](api-interfaces-dynamicswebapi.uploadrequest#nocache)
* [timeout](api-interfaces-dynamicswebapi.uploadrequest#timeout)
* [token](api-interfaces-dynamicswebapi.uploadrequest#token)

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
<a id="data"></a>

###  data

**● data**: *`Uint8Array` \| `Buffer`*

Binary Buffer

___
<a id="fieldname"></a>

###  fieldName

**● fieldName**: *`string`*

File Field Name

___
<a id="filename"></a>

###  fileName

**● fileName**: *`string`*

Name of the file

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

