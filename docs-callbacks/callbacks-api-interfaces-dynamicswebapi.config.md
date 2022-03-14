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
* [proxy](callbacks-api-interfaces-dynamicswebapi.config#proxy)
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

___
<a id="impersonateaad"></a>

### `<Optional>` impersonateAAD

**● impersonateAAD**: *`string`*

___
<a id="includeannotations"></a>

### `<Optional>` includeAnnotations

**● includeAnnotations**: *`string`*

___
<a id="maxpagesize"></a>

### `<Optional>` maxPageSize

**● maxPageSize**: *`string`*

___
<a id="ontokenrefresh"></a>

### `<Optional>` onTokenRefresh

**● onTokenRefresh**: *`function`*

#### Type declaration
▸(callback: *[OnTokenAcquiredCallback](callbacks-api-interfaces-dynamicswebapi.ontokenacquiredcallback)*): `void`

**Parameters:**

| Name | Type |
| ------ | ------ |
| callback | [OnTokenAcquiredCallback](callbacks-api-interfaces-dynamicswebapi.ontokenacquiredcallback) |

**Returns:** `void`

___
<a id="proxy"></a>

### `<Optional>` proxy

**● proxy**: *[ProxyConfig](callbacks-api-interfaces-dynamicswebapi.proxyconfig)*

___
<a id="returnrepresentation"></a>

### `<Optional>` returnRepresentation

**● returnRepresentation**: *`boolean`*

___
<a id="timeout"></a>

### `<Optional>` timeout

**● timeout**: *`number`*

___
<a id="useentitynames"></a>

### `<Optional>` useEntityNames

**● useEntityNames**: *`boolean`*

___
<a id="webapiurl"></a>

### `<Optional>` webApiUrl

**● webApiUrl**: *`string`*

___
<a id="webapiversion"></a>

### `<Optional>` webApiVersion

**● webApiVersion**: *`string`*

___

