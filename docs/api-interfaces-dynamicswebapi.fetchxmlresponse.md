---
id: api-interfaces-dynamicswebapi.fetchxmlresponse
title: FetchXmlResponse
sidebar_label: FetchXmlResponse
---

[dynamics-web-api](api-readme) > [DynamicsWebApi](api-classes-dynamicswebapi) > [FetchXmlResponse](api-interfaces-dynamicswebapi.fetchxmlresponse)

## Interface

## Type parameters
#### T 
## Hierarchy

 [MultipleResponse](api-interfaces-dynamicswebapi.multipleresponse)<`T`>

**↳ FetchXmlResponse**

### Properties

* [@Microsoft.Dynamics.CRM.totalrecordcount](api-interfaces-dynamicswebapi.fetchxmlresponse#_microsoft_dynamics_crm_totalrecordcount)
* [@Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded](api-interfaces-dynamicswebapi.fetchxmlresponse#_microsoft_dynamics_crm_totalrecordcountlimitexceeded)
* [PagingInfo](api-interfaces-dynamicswebapi.fetchxmlresponse#paginginfo)
* [oDataContext](api-interfaces-dynamicswebapi.fetchxmlresponse#odatacontext)
* [oDataCount](api-interfaces-dynamicswebapi.fetchxmlresponse#odatacount)
* [value](api-interfaces-dynamicswebapi.fetchxmlresponse#value)

---

## Properties

<a id="_microsoft_dynamics_crm_totalrecordcount"></a>

### `<Optional>` @Microsoft.Dynamics.CRM.totalrecordcount

**● @Microsoft.Dynamics.CRM.totalrecordcount**: *`number`*

___
<a id="_microsoft_dynamics_crm_totalrecordcountlimitexceeded"></a>

### `<Optional>` @Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded

**● @Microsoft.Dynamics.CRM.totalrecordcountlimitexceeded**: *`boolean`*

___
<a id="paginginfo"></a>

### `<Optional>` PagingInfo

**● PagingInfo**: *`object`*

#### Type declaration

`Optional`  cookie: `string`

`Optional`  nextPage: `number`

___
<a id="odatacontext"></a>

### `<Optional>` oDataContext

**● oDataContext**: *`string`*

___
<a id="odatacount"></a>

### `<Optional>` oDataCount

**● oDataCount**: *`number`*

___
<a id="value"></a>

### `<Optional>` value

**● value**: *`T`[]*

___

