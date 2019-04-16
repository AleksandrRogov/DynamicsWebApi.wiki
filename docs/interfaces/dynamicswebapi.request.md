[dynamics-web-api](../README.md) > [DynamicsWebApi](../classes/dynamicswebapi.md) > [Request](../interfaces/dynamicswebapi.request.md)

# Interface: Request

## Hierarchy

**Request**

↳  [CRUDRequest](dynamicswebapi.crudrequest.md)

↳  [RetrieveMultipleRequest](dynamicswebapi.retrievemultiplerequest.md)

## Index

### Properties

* [async](dynamicswebapi.request.md#async)
* [collection](dynamicswebapi.request.md#collection)
* [impersonate](dynamicswebapi.request.md#impersonate)
* [noCache](dynamicswebapi.request.md#nocache)
* [token](dynamicswebapi.request.md#token)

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
<a id="impersonate"></a>

### `<Optional>` impersonate

**● impersonate**: *`string`*

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

___
<a id="nocache"></a>

### `<Optional>` noCache

**● noCache**: *`boolean`*

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

___
<a id="token"></a>

### `<Optional>` token

**● token**: *`string`*

Authorization Token. If set, onTokenRefresh will not be called.

___

