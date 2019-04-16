---
id: api-interfaces-dynamicswebapi.updaterequest
title: UpdateRequest
sidebar_label: UpdateRequest
---

[dynamics-web-api](callbacks-api-readme.md) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi.md) > [UpdateRequest](callbacks-api-interfaces-dynamicswebapi.updaterequest.md)

## Interface

## Hierarchy

↳  [UpdateRequestBase](callbacks-api-interfaces-dynamicswebapi.updaterequestbase.md)

**↳ UpdateRequest**

### Properties

* [async](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#async)
* [collection](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#collection)
* [duplicateDetection](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#duplicatedetection)
* [entity](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#entity)
* [expand](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#expand)
* [id](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#id)
* [ifmatch](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#ifmatch)
* [impersonate](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#impersonate)
* [includeAnnotations](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#includeannotations)
* [key](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#key)
* [mergeLabels](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#mergelabels)
* [noCache](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#nocache)
* [returnRepresentation](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#returnrepresentation)
* [select](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#select)
* [token](callbacks-api-interfaces-dynamicswebapi.updaterequest.md#token)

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

**● expand**: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)[]*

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
<a id="mergelabels"></a>

### `<Optional>` mergeLabels

**● mergeLabels**: *`boolean`*

If set to 'true', DynamicsWebApi adds a request header 'MSCRM.MergeLabels: true'. Default value is 'false'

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

