# Interface: DeleteRequest

[DynamicsWebApi](../wiki/v1-DynamicsWebApi).DeleteRequest

## Hierarchy

- [`CRUDRequest`](../wiki/v1-DynamicsWebApi.CRUDRequest)

  ↳ **`DeleteRequest`**

## Table of contents

### Properties

- [async](../wiki/v1-DynamicsWebApi.DeleteRequest#async)
- [bypassCustomPluginExecution](../wiki/v1-DynamicsWebApi.DeleteRequest#bypasscustompluginexecution)
- [collection](../wiki/v1-DynamicsWebApi.DeleteRequest#collection)
- [contentId](../wiki/v1-DynamicsWebApi.DeleteRequest#contentid)
- [fieldName](../wiki/v1-DynamicsWebApi.DeleteRequest#fieldname)
- [id](../wiki/v1-DynamicsWebApi.DeleteRequest#id)
- [ifmatch](../wiki/v1-DynamicsWebApi.DeleteRequest#ifmatch)
- [impersonate](../wiki/v1-DynamicsWebApi.DeleteRequest#impersonate)
- [impersonateAAD](../wiki/v1-DynamicsWebApi.DeleteRequest#impersonateaad)
- [key](../wiki/v1-DynamicsWebApi.DeleteRequest#key)
- [noCache](../wiki/v1-DynamicsWebApi.DeleteRequest#nocache)
- [partitionId](../wiki/v1-DynamicsWebApi.DeleteRequest#partitionid)
- [skipNameCheck](../wiki/v1-DynamicsWebApi.DeleteRequest#skipnamecheck)
- [timeout](../wiki/v1-DynamicsWebApi.DeleteRequest#timeout)
- [token](../wiki/v1-DynamicsWebApi.DeleteRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[async](../wiki/v1-DynamicsWebApi.CRUDRequest#async)

___

### bypassCustomPluginExecution

• `Optional` **bypassCustomPluginExecution**: `boolean`

v.1.7.5+ If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[collection](../wiki/v1-DynamicsWebApi.CRUDRequest#collection)

___

### contentId

• `Optional` **contentId**: `string`

BATCH REQUESTS ONLY! Sets Content-ID header or references request in a Change Set.

___

### fieldName

• `Optional` **fieldName**: `string`

Field name that needs to be cleared (for example File Field)

___

### id

• `Optional` **id**: `string`

**`Deprecated`**

Use "key" instead. A String representing the Primary Key(GUID) of the record.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[id](../wiki/v1-DynamicsWebApi.CRUDRequest#id)

___

### ifmatch

• `Optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[impersonate](../wiki/v1-DynamicsWebApi.CRUDRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[impersonateAAD](../wiki/v1-DynamicsWebApi.CRUDRequest#impersonateaad)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[key](../wiki/v1-DynamicsWebApi.CRUDRequest#key)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[noCache](../wiki/v1-DynamicsWebApi.CRUDRequest#nocache)

___

### partitionId

• `Optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

___

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[skipNameCheck](../wiki/v1-DynamicsWebApi.CRUDRequest#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[timeout](../wiki/v1-DynamicsWebApi.CRUDRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CRUDRequest](../wiki/v1-DynamicsWebApi.CRUDRequest).[token](../wiki/v1-DynamicsWebApi.CRUDRequest#token)
