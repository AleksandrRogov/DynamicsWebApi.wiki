---
id: api-interfaces-dynamicswebapi.updaterequestbase
title: UpdateRequestBase
sidebar_label: UpdateRequestBase
---

[dynamics-web-api](api-readme.md) > [DynamicsWebApi](api-classes-dynamicswebapi.md) > [UpdateRequestBase](api-interfaces-dynamicswebapi.updaterequestbase.md)

## Interface

## Hierarchy

↳  [CRUDRequest](api-interfaces-dynamicswebapi.crudrequest.md)

**↳ UpdateRequestBase**

↳  [UpdateRequest](api-interfaces-dynamicswebapi.updaterequest.md)

↳  [UpsertRequest](api-interfaces-dynamicswebapi.upsertrequest.md)

### Properties

* [async](api-interfaces-dynamicswebapi.updaterequestbase.md#async)
* [collection](api-interfaces-dynamicswebapi.updaterequestbase.md#collection)
* [duplicateDetection](api-interfaces-dynamicswebapi.updaterequestbase.md#duplicatedetection)
* [entity](api-interfaces-dynamicswebapi.updaterequestbase.md#entity)
* [expand](api-interfaces-dynamicswebapi.updaterequestbase.md#expand)
* [id](api-interfaces-dynamicswebapi.updaterequestbase.md#id)
* [ifmatch](api-interfaces-dynamicswebapi.updaterequestbase.md#ifmatch)
* [impersonate](api-interfaces-dynamicswebapi.updaterequestbase.md#impersonate)
* [includeAnnotations](api-interfaces-dynamicswebapi.updaterequestbase.md#includeannotations)
* [key](api-interfaces-dynamicswebapi.updaterequestbase.md#key)
* [noCache](api-interfaces-dynamicswebapi.updaterequestbase.md#nocache)
* [returnRepresentation](api-interfaces-dynamicswebapi.updaterequestbase.md#returnrepresentation)
* [select](api-interfaces-dynamicswebapi.updaterequestbase.md#select)
* [token](api-interfaces-dynamicswebapi.updaterequestbase.md#token)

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
<a id="duplicatedetection"></a>

### `<Optional>` duplicateDetection

**● duplicateDetection**: *`boolean`*

v.1.3.4+ Web API v9+ only! Boolean that enables duplicate detection.

___
<a id="entity"></a>

### `<Optional>` entity

**● entity**: *`any`*

A JavaScript object with properties corresponding to the logical name of entity attributes(exceptions are lookups and single - valued navigation properties).

___
<a id="expand"></a>

### `<Optional>` expand

**● expand**: *[Expand](api-interfaces-dynamicswebapi.expand.md)[]*

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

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
<a id="includeannotations"></a>

### `<Optional>` includeAnnotations

**● includeAnnotations**: *`string`*

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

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
<a id="returnrepresentation"></a>

### `<Optional>` returnRepresentation

**● returnRepresentation**: *`boolean`*

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

___
<a id="select"></a>

### `<Optional>` select

**● select**: *`string`[]*

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

___
<a id="token"></a>

### `<Optional>` token

**● token**: *`string`*

Authorization Token. If set, onTokenRefresh will not be called.

___

