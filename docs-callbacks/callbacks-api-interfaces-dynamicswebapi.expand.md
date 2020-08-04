---
id: api-interfaces-dynamicswebapi.expand
title: Expand
sidebar_label: Expand
---

[dynamics-web-api](callbacks-api-readme) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi) > [Expand](callbacks-api-interfaces-dynamicswebapi.expand)

## Interface

## Hierarchy

**Expand**

### Properties

* [expand](callbacks-api-interfaces-dynamicswebapi.expand#expand)
* [filter](callbacks-api-interfaces-dynamicswebapi.expand#filter)
* [orderBy](callbacks-api-interfaces-dynamicswebapi.expand#orderby)
* [property](callbacks-api-interfaces-dynamicswebapi.expand#property)
* [select](callbacks-api-interfaces-dynamicswebapi.expand#select)
* [top](callbacks-api-interfaces-dynamicswebapi.expand#top)

---

## Properties

<a id="expand"></a>

### `<Optional>` expand

**● expand**: *[Expand](callbacks-api-interfaces-dynamicswebapi.expand)[]*

An Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned.

___
<a id="filter"></a>

### `<Optional>` filter

**● filter**: *`string`*

Use the $filter system query option to set criteria for which entities will be returned.

___
<a id="orderby"></a>

### `<Optional>` orderBy

**● orderBy**: *`string`[]*

An Array(of Strings) representing the order in which items are returned using the $orderby system query option.Use the asc or desc suffix to specify ascending or descending order respectively.The default is ascending if the suffix isn't applied.

___
<a id="property"></a>

### `<Optional>` property

**● property**: *`string`*

A name of a single-valued navigation property which needs to be expanded.

___
<a id="select"></a>

### `<Optional>` select

**● select**: *`string`[]*

An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned.

___
<a id="top"></a>

### `<Optional>` top

**● top**: *`number`*

Limit the number of results returned by using the $top system query option.Do not use $top with $count!

___

