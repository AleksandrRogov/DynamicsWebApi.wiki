---
id: api-interfaces-dynamicswebapi.fetchxmlresponse
title: FetchXmlResponse
sidebar_label: FetchXmlResponse
---

[dynamics-web-api](callbacks-api-readme) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi) > [FetchXmlResponse](callbacks-api-interfaces-dynamicswebapi.fetchxmlresponse)

## Interface

## Type parameters
#### T 
## Hierarchy

 [MultipleResponse](callbacks-api-interfaces-dynamicswebapi.multipleresponse)<`T`>

**↳ FetchXmlResponse**

### Properties

* [PagingInfo](callbacks-api-interfaces-dynamicswebapi.fetchxmlresponse#paginginfo)
* [value](callbacks-api-interfaces-dynamicswebapi.fetchxmlresponse#value)

---

## Properties

<a id="paginginfo"></a>

### `<Optional>` PagingInfo

**● PagingInfo**: *`object`*

Paging information

#### Type declaration

`Optional`  cookie: `string`

Next page cookie

`Optional`  nextPage: `number`

Number of the next page

___
<a id="value"></a>

### `<Optional>` value

**● value**: *`T`[]*

Multiple respone entities

___

