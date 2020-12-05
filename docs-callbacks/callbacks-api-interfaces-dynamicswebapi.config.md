---
id: api-interfaces-dynamicswebapi.config
title: Config
sidebar_label: Config
---

[dynamics-web-api](callbacks-api-readme) > [DynamicsWebApi](callbacks-api-classes-dynamicswebapi) > [Config](callbacks-api-interfaces-dynamicswebapi.config)

## Interface

## Hierarchy

**Config**

### Properties

* [impersonate](callbacks-api-interfaces-dynamicswebapi.config#impersonate)
* [impersonateAAD](callbacks-api-interfaces-dynamicswebapi.config#impersonateaad)
* [includeAnnotations](callbacks-api-interfaces-dynamicswebapi.config#includeannotations)
* [maxPageSize](callbacks-api-interfaces-dynamicswebapi.config#maxpagesize)
* [onTokenRefresh](callbacks-api-interfaces-dynamicswebapi.config#ontokenrefresh)
* [returnRepresentation](callbacks-api-interfaces-dynamicswebapi.config#returnrepresentation)
* [timeout](callbacks-api-interfaces-dynamicswebapi.config#timeout)
* [useEntityNames](callbacks-api-interfaces-dynamicswebapi.config#useentitynames)
* [webApiUrl](callbacks-api-interfaces-dynamicswebapi.config#webapiurl)
* [webApiVersion](callbacks-api-interfaces-dynamicswebapi.config#webapiversion)

---

## Properties

<a id="impersonate"></a>

### `<Optional>` impersonate

**● impersonate**: *`string`*

A String representing a GUID value for the Dynamics 365 system user id

___
<a id="impersonateaad"></a>

### `<Optional>` impersonateAAD

**● impersonateAAD**: *`string`*

Impersonates the user. A String representing the GUID value for the Azure active directory object id.

___
<a id="includeannotations"></a>

### `<Optional>` includeAnnotations

**● includeAnnotations**: *`string`*

Sets Prefer header with value "odata.include-annotations=" and the specified annotation.Annotations provide additional information about lookups, options sets and other complex attribute types.

___
<a id="maxpagesize"></a>

### `<Optional>` maxPageSize

**● maxPageSize**: *`string`*

Sets the odata.maxpagesize preference value to request the number of entities returned in the response.

___
<a id="ontokenrefresh"></a>

### `<Optional>` onTokenRefresh

**● onTokenRefresh**: *`function`*

A function that is called when a security token needs to be refreshed.

#### Type declaration
▸(callback: *[OnTokenAcquiredCallback](callbacks-api-interfaces-dynamicswebapi.ontokenacquiredcallback)*): `void`

**Parameters:**

| Name | Type |
| ------ | ------ |
| callback | [OnTokenAcquiredCallback](callbacks-api-interfaces-dynamicswebapi.ontokenacquiredcallback) |

**Returns:** `void`

___
<a id="returnrepresentation"></a>

### `<Optional>` returnRepresentation

**● returnRepresentation**: *`boolean`*

Sets Prefer header request with value "return=representation".Use this property to return just created or updated entity in a single request.

___
<a id="timeout"></a>

### `<Optional>` timeout

**● timeout**: *`number`*

Sets a number of milliseconds before a request times out

___
<a id="useentitynames"></a>

### `<Optional>` useEntityNames

**● useEntityNames**: *`boolean`*

Indicates whether to use Entity Logical Names instead of Collection Logical Names.

___
<a id="webapiurl"></a>

### `<Optional>` webApiUrl

**● webApiUrl**: *`string`*

A String representing the GUID value for the Dynamics 365 system user id.Impersonates the user.

___
<a id="webapiversion"></a>

### `<Optional>` webApiVersion

**● webApiVersion**: *`string`*

The version of Web API to use, for example: "8.1"

___

