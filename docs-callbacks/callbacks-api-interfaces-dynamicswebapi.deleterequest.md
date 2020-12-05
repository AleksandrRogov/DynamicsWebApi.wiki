---
id: api-interfaces-dynamicswebapi.deleterequest
title: DeleteRequest
sidebar_label: DeleteRequest
---

[dynamics-web-api](callbacks-api-readme) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi) > [DeleteRequest](callbacks-api-interfaces-dynamicswebapi.deleterequest)

## Interface

## Hierarchy

↳  [CRUDRequest](callbacks-api-interfaces-dynamicswebapi.crudrequest)

**↳ DeleteRequest**

### Properties

* [async](callbacks-api-interfaces-dynamicswebapi.deleterequest#async)
* [collection](callbacks-api-interfaces-dynamicswebapi.deleterequest#collection)
* [contentId](callbacks-api-interfaces-dynamicswebapi.deleterequest#contentid)
* [fieldName](callbacks-api-interfaces-dynamicswebapi.deleterequest#fieldname)
* [id](callbacks-api-interfaces-dynamicswebapi.deleterequest#id)
* [ifmatch](callbacks-api-interfaces-dynamicswebapi.deleterequest#ifmatch)
* [impersonate](callbacks-api-interfaces-dynamicswebapi.deleterequest#impersonate)
* [impersonateAAD](callbacks-api-interfaces-dynamicswebapi.deleterequest#impersonateaad)
* [key](callbacks-api-interfaces-dynamicswebapi.deleterequest#key)
* [noCache](callbacks-api-interfaces-dynamicswebapi.deleterequest#nocache)
* [timeout](callbacks-api-interfaces-dynamicswebapi.deleterequest#timeout)
* [token](callbacks-api-interfaces-dynamicswebapi.deleterequest#token)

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
<a id="contentid"></a>

### `<Optional>` contentId

**● contentId**: *`string`*

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

___
<a id="fieldname"></a>

### `<Optional>` fieldName

**● fieldName**: *`string`*

Field name that needs to be cleared (for example File Field)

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

