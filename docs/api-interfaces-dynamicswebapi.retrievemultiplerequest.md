---
id: api-interfaces-dynamicswebapi.retrievemultiplerequest
title: RetrieveMultipleRequest
sidebar_label: RetrieveMultipleRequest
---

[dynamics-web-api](api-readme) > [DynamicsWebApi](api-classes-dynamicswebapi) > [RetrieveMultipleRequest](api-interfaces-dynamicswebapi.retrievemultiplerequest)

## Interface

## Hierarchy

↳  [Request](api-interfaces-dynamicswebapi.request)

**↳ RetrieveMultipleRequest**

### Properties

* [apply](api-interfaces-dynamicswebapi.retrievemultiplerequest#apply)
* [async](api-interfaces-dynamicswebapi.retrievemultiplerequest#async)
* [collection](api-interfaces-dynamicswebapi.retrievemultiplerequest#collection)
* [count](api-interfaces-dynamicswebapi.retrievemultiplerequest#count)
* [expand](api-interfaces-dynamicswebapi.retrievemultiplerequest#expand)
* [filter](api-interfaces-dynamicswebapi.retrievemultiplerequest#filter)
* [impersonate](api-interfaces-dynamicswebapi.retrievemultiplerequest#impersonate)
* [impersonateAAD](api-interfaces-dynamicswebapi.retrievemultiplerequest#impersonateaad)
* [includeAnnotations](api-interfaces-dynamicswebapi.retrievemultiplerequest#includeannotations)
* [maxPageSize](api-interfaces-dynamicswebapi.retrievemultiplerequest#maxpagesize)
* [noCache](api-interfaces-dynamicswebapi.retrievemultiplerequest#nocache)
* [orderBy](api-interfaces-dynamicswebapi.retrievemultiplerequest#orderby)
* [select](api-interfaces-dynamicswebapi.retrievemultiplerequest#select)
* [timeout](api-interfaces-dynamicswebapi.retrievemultiplerequest#timeout)
* [token](api-interfaces-dynamicswebapi.retrievemultiplerequest#token)
* [top](api-interfaces-dynamicswebapi.retrievemultiplerequest#top)
* [trackChanges](api-interfaces-dynamicswebapi.retrievemultiplerequest#trackchanges)

---

## Properties

<a id="apply"></a>

### `<Optional>` apply

**● apply**: *`string`*

Use the $apply to aggregate and group your data dynamically

___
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
<a id="count"></a>

### `<Optional>` count

**● count**: *`boolean`*

Boolean that sets the $count system query option with a value of true to include a count of entities that match the filter criteria up to 5000(per page).Do not use $top with $count!

___
<a id="expand"></a>

### `<Optional>` expand

**● expand**: *[Expand](api-interfaces-dynamicswebapi.expand)[]*

An array of Expand Objects(described below the table) representing the $expand OData System Query Option value to control which related records are also returned.

___
<a id="filter"></a>

### `<Optional>` filter

**● filter**: *`string`*

Use the $filter system query option to set criteria for which entities will be returned.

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
<a id="maxpagesize"></a>

### `<Optional>` maxPageSize

**● maxPageSize**: *`number`*

Sets the odata.maxpagesize preference value to request the number of entities returned in the response.

___
<a id="nocache"></a>

### `<Optional>` noCache

**● noCache**: *`boolean`*

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

___
<a id="orderby"></a>

### `<Optional>` orderBy

**● orderBy**: *`string`[]*

An Array(of string) representing the order in which items are returned using the $orderby system query option.Use the asc or desc suffix to specify ascending or descending order respectively.The default is ascending if the suffix isn't applied.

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
<a id="top"></a>

### `<Optional>` top

**● top**: *`number`*

Limit the number of results returned by using the $top system query option.Do not use $top with $count!

___
<a id="trackchanges"></a>

### `<Optional>` trackChanges

**● trackChanges**: *`boolean`*

Sets Prefer header with value 'odata.track-changes' to request that a delta link be returned which can subsequently be used to retrieve entity changes.

___

