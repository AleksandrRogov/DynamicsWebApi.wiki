[dynamics-web-api](../README.md) > [DynamicsWebApi](../classes/dynamicswebapi.md) > [Expand](../interfaces/dynamicswebapi.expand.md)

# Interface: Expand

## Hierarchy

**Expand**

## Index

### Properties

* [filter](dynamicswebapi.expand.md#filter)
* [orderBy](dynamicswebapi.expand.md#orderby)
* [property](dynamicswebapi.expand.md#property)
* [select](dynamicswebapi.expand.md#select)
* [top](dynamicswebapi.expand.md#top)

---

## Properties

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

