---
id: api-interfaces-dynamicswebapi.retrieverequest
title: RetrieveRequest
sidebar_label: RetrieveRequest
---

[dynamics-web-api](callbacks-api-readme.md) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi.md) > [RetrieveRequest](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md)

## Interface

## Hierarchy

↳  [CRUDRequest](callbacks-api-interfaces-dynamicswebapi.crudrequest.md)

**↳ RetrieveRequest**

### Properties

* [async](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#async)
* [collection](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#collection)
* [expand](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#expand)
* [filter](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#filter)
* [id](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#id)
* [ifmatch](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#ifmatch)
* [ifnonematch](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#ifnonematch)
* [impersonate](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#impersonate)
* [includeAnnotations](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#includeannotations)
* [key](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#key)
* [metadataAttributeType](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#metadataattributetype)
* [navigationProperty](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#navigationproperty)
* [navigationPropertyKey](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#navigationpropertykey)
* [noCache](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#nocache)
* [savedQuery](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#savedquery)
* [select](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#select)
* [token](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#token)
* [userQuery](callbacks-api-interfaces-dynamicswebapi.retrieverequest.md#userquery)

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
<a id="expand"></a>

### `<Optional>` expand

**● expand**: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand.md)[]*

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___
<a id="filter"></a>

### `<Optional>` filter

**● filter**: *`string`*

Use the $filter system query option to set criteria for which entities will be returned.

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
<a id="ifnonematch"></a>

### `<Optional>` ifnonematch

**● ifnonematch**: *`string`*

Sets If-None-Match header value that enables to use conditional retrieval in applicable requests.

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
<a id="metadataattributetype"></a>

### `<Optional>` metadataAttributeType

**● metadataAttributeType**: *`string`*

v.1.4.3 + Casts the AttributeMetadata to a specific type. (Used in requests to Attribute Metadata).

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
<a id="savedquery"></a>

### `<Optional>` savedQuery

**● savedQuery**: *`string`*

A String representing the GUID value of the saved query.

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
<a id="userquery"></a>

### `<Optional>` userQuery

**● userQuery**: *`string`*

A String representing the GUID value of the user query.

___

