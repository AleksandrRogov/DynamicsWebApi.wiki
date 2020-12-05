---
id: api-interfaces-dynamicswebapi.retrieverequest
title: RetrieveRequest
sidebar_label: RetrieveRequest
---

[dynamics-web-api](callbacks-api-readme) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi) > [RetrieveRequest](callbacks-api-interfaces-dynamicswebapi.retrieverequest)

## Interface

## Hierarchy

↳  [CRUDRequest](callbacks-api-interfaces-dynamicswebapi.crudrequest)

**↳ RetrieveRequest**

### Properties

* [async](callbacks-api-interfaces-dynamicswebapi.retrieverequest#async)
* [collection](callbacks-api-interfaces-dynamicswebapi.retrieverequest#collection)
* [expand](callbacks-api-interfaces-dynamicswebapi.retrieverequest#expand)
* [id](callbacks-api-interfaces-dynamicswebapi.retrieverequest#id)
* [ifmatch](callbacks-api-interfaces-dynamicswebapi.retrieverequest#ifmatch)
* [ifnonematch](callbacks-api-interfaces-dynamicswebapi.retrieverequest#ifnonematch)
* [impersonate](callbacks-api-interfaces-dynamicswebapi.retrieverequest#impersonate)
* [impersonateAAD](callbacks-api-interfaces-dynamicswebapi.retrieverequest#impersonateaad)
* [includeAnnotations](callbacks-api-interfaces-dynamicswebapi.retrieverequest#includeannotations)
* [key](callbacks-api-interfaces-dynamicswebapi.retrieverequest#key)
* [metadataAttributeType](callbacks-api-interfaces-dynamicswebapi.retrieverequest#metadataattributetype)
* [navigationProperty](callbacks-api-interfaces-dynamicswebapi.retrieverequest#navigationproperty)
* [navigationPropertyKey](callbacks-api-interfaces-dynamicswebapi.retrieverequest#navigationpropertykey)
* [noCache](callbacks-api-interfaces-dynamicswebapi.retrieverequest#nocache)
* [savedQuery](callbacks-api-interfaces-dynamicswebapi.retrieverequest#savedquery)
* [select](callbacks-api-interfaces-dynamicswebapi.retrieverequest#select)
* [timeout](callbacks-api-interfaces-dynamicswebapi.retrieverequest#timeout)
* [token](callbacks-api-interfaces-dynamicswebapi.retrieverequest#token)
* [userQuery](callbacks-api-interfaces-dynamicswebapi.retrieverequest#userquery)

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

**● expand**: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand)[]*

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
<a id="impersonateaad"></a>

### `<Optional>` impersonateAAD

**● impersonateAAD**: *`string`*

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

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
<a id="userquery"></a>

### `<Optional>` userQuery

**● userQuery**: *`string`*

A String representing the GUID value of the user query.

___

