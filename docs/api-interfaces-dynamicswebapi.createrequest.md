---
id: api-interfaces-dynamicswebapi.createrequest
title: CreateRequest
sidebar_label: CreateRequest
---

[dynamics-web-api](api-readme.md) > [DynamicsWebApi](api-classes-dynamicswebapi.md) > [CreateRequest](api-interfaces-dynamicswebapi.createrequest.md)

## Interface

## Hierarchy

↳  [CRUDRequest](api-interfaces-dynamicswebapi.crudrequest.md)

**↳ CreateRequest**

### Properties

* [async](api-interfaces-dynamicswebapi.createrequest.md#async)
* [collection](api-interfaces-dynamicswebapi.createrequest.md#collection)
* [duplicateDetection](api-interfaces-dynamicswebapi.createrequest.md#duplicatedetection)
* [entity](api-interfaces-dynamicswebapi.createrequest.md#entity)
* [expand](api-interfaces-dynamicswebapi.createrequest.md#expand)
* [id](api-interfaces-dynamicswebapi.createrequest.md#id)
* [impersonate](api-interfaces-dynamicswebapi.createrequest.md#impersonate)
* [includeAnnotations](api-interfaces-dynamicswebapi.createrequest.md#includeannotations)
* [key](api-interfaces-dynamicswebapi.createrequest.md#key)
* [navigationProperty](api-interfaces-dynamicswebapi.createrequest.md#navigationproperty)
* [navigationPropertyKey](api-interfaces-dynamicswebapi.createrequest.md#navigationpropertykey)
* [noCache](api-interfaces-dynamicswebapi.createrequest.md#nocache)
* [returnRepresentation](api-interfaces-dynamicswebapi.createrequest.md#returnrepresentation)
* [token](api-interfaces-dynamicswebapi.createrequest.md#token)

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
<a id="navigationproperty"></a>

### `<Optional>` navigationProperty

**● navigationProperty**: *`string`*

A String representing the name of a single - valued navigation property.Useful when needed to retrieve information about a related record in a single request.

___
<a id="navigationpropertykey"></a>

### `<Optional>` navigationPropertyKey

**● navigationPropertyKey**: *`string`*

v.1.4.3 + A String representing navigation property's Primary Key (GUID) or Alternate Key(s). (For example, to retrieve Attribute Metadata).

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
<a id="token"></a>

### `<Optional>` token

**● token**: *`string`*

Authorization Token. If set, onTokenRefresh will not be called.

___

