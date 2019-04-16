[dynamics-web-api](../README.md) > [DynamicsWebApi](../classes/dynamicswebapi.md) > [UpdateRequestBase](../interfaces/dynamicswebapi.updaterequestbase.md)

# Interface: UpdateRequestBase

## Hierarchy

↳  [CRUDRequest](dynamicswebapi.crudrequest.md)

**↳ UpdateRequestBase**

↳  [UpdateRequest](dynamicswebapi.updaterequest.md)

↳  [UpsertRequest](dynamicswebapi.upsertrequest.md)

## Index

### Properties

* [async](dynamicswebapi.updaterequestbase.md#async)
* [collection](dynamicswebapi.updaterequestbase.md#collection)
* [duplicateDetection](dynamicswebapi.updaterequestbase.md#duplicatedetection)
* [entity](dynamicswebapi.updaterequestbase.md#entity)
* [expand](dynamicswebapi.updaterequestbase.md#expand)
* [id](dynamicswebapi.updaterequestbase.md#id)
* [ifmatch](dynamicswebapi.updaterequestbase.md#ifmatch)
* [impersonate](dynamicswebapi.updaterequestbase.md#impersonate)
* [includeAnnotations](dynamicswebapi.updaterequestbase.md#includeannotations)
* [key](dynamicswebapi.updaterequestbase.md#key)
* [noCache](dynamicswebapi.updaterequestbase.md#nocache)
* [returnRepresentation](dynamicswebapi.updaterequestbase.md#returnrepresentation)
* [select](dynamicswebapi.updaterequestbase.md#select)
* [token](dynamicswebapi.updaterequestbase.md#token)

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

**● expand**: *[Expand](dynamicswebapi.expand.md)[]*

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

