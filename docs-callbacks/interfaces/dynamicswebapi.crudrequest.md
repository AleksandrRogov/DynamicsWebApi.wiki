[dynamics-web-api](../README.md) > [DynamicsWebApi](../classes/dynamicswebapi.md) > [CRUDRequest](../interfaces/dynamicswebapi.crudrequest.md)

# Interface: CRUDRequest

## Hierarchy

 [Request](dynamicswebapi.request.md)

**↳ CRUDRequest**

↳  [CreateRequest](dynamicswebapi.createrequest.md)

↳  [UpdateRequestBase](dynamicswebapi.updaterequestbase.md)

↳  [DeleteRequest](dynamicswebapi.deleterequest.md)

↳  [RetrieveRequest](dynamicswebapi.retrieverequest.md)

## Index

### Properties

* [async](dynamicswebapi.crudrequest.md#async)
* [collection](dynamicswebapi.crudrequest.md#collection)
* [id](dynamicswebapi.crudrequest.md#id)
* [impersonate](dynamicswebapi.crudrequest.md#impersonate)
* [key](dynamicswebapi.crudrequest.md#key)
* [noCache](dynamicswebapi.crudrequest.md#nocache)
* [token](dynamicswebapi.crudrequest.md#token)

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
<a id="id"></a>

### `<Optional>` id

**● id**: *`string`*

DEPRECATED Use "key" instead. A String representing the Primary Key(GUID) of the record.

___
<a id="impersonate"></a>

### `<Optional>` impersonate

**● impersonate**: *`string`*

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

___
<a id="key"></a>

### `<Optional>` key

**● key**: *`string`*

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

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

