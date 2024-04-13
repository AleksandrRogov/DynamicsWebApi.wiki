# Interface: DeleteRequest

[DynamicsWebApi](../wiki/callbacks-DynamicsWebApi).DeleteRequest

## Hierarchy

- [`CRUDRequest`](../wiki/callbacks-DynamicsWebApi.CRUDRequest)

  ↳ **`DeleteRequest`**

## Table of contents

### Properties

- [async](../wiki/callbacks-DynamicsWebApi.DeleteRequest#async)
- [bypassCustomPluginExecution](../wiki/callbacks-DynamicsWebApi.DeleteRequest#bypasscustompluginexecution)
- [collection](../wiki/callbacks-DynamicsWebApi.DeleteRequest#collection)
- [contentId](../wiki/callbacks-DynamicsWebApi.DeleteRequest#contentid)
- [fieldName](../wiki/callbacks-DynamicsWebApi.DeleteRequest#fieldname)
- [id](../wiki/callbacks-DynamicsWebApi.DeleteRequest#id)
- [ifmatch](../wiki/callbacks-DynamicsWebApi.DeleteRequest#ifmatch)
- [impersonate](../wiki/callbacks-DynamicsWebApi.DeleteRequest#impersonate)
- [impersonateAAD](../wiki/callbacks-DynamicsWebApi.DeleteRequest#impersonateaad)
- [key](../wiki/callbacks-DynamicsWebApi.DeleteRequest#key)
- [noCache](../wiki/callbacks-DynamicsWebApi.DeleteRequest#nocache)
- [partitionId](../wiki/callbacks-DynamicsWebApi.DeleteRequest#partitionid)
- [skipNameCheck](../wiki/callbacks-DynamicsWebApi.DeleteRequest#skipnamecheck)
- [timeout](../wiki/callbacks-DynamicsWebApi.DeleteRequest#timeout)
- [token](../wiki/callbacks-DynamicsWebApi.DeleteRequest#token)

## Properties

### async

• `Optional` **async**: `boolean`

XHR requests only! Indicates whether the requests should be made synchronously or asynchronously.Default value is 'true'(asynchronously).

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[async](../wiki/callbacks-DynamicsWebApi.CRUDRequest#async)

___

### bypassCustomPluginExecution

• `Optional` **bypassCustomPluginExecution**: `boolean`

v.1.7.5+ If set to true, the request bypasses custom business logic, all synchronous plug-ins and real-time workflows are disabled. Check for special exceptions in Microsft Docs.

___

### collection

• `Optional` **collection**: `string`

The name of the Entity Collection or Entity Logical name.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[collection](../wiki/callbacks-DynamicsWebApi.CRUDRequest#collection)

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

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[id](../wiki/callbacks-DynamicsWebApi.CRUDRequest#id)

___

### ifmatch

• `Optional` **ifmatch**: `string`

Sets If-Match header value that enables to use conditional retrieval or optimistic concurrency in applicable requests.

___

### impersonate

• `Optional` **impersonate**: `string`

Impersonates the user.A String representing the GUID value for the Dynamics 365 system user id.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[impersonate](../wiki/callbacks-DynamicsWebApi.CRUDRequest#impersonate)

___

### impersonateAAD

• `Optional` **impersonateAAD**: `string`

Impersonates the user.A String representing the GUID value for the Azure active directory object id.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[impersonateAAD](../wiki/callbacks-DynamicsWebApi.CRUDRequest#impersonateaad)

___

### key

• `Optional` **key**: `string`

A String representing collection record's Primary Key (GUID) or Alternate Key(s).

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[key](../wiki/callbacks-DynamicsWebApi.CRUDRequest#key)

___

### noCache

• `Optional` **noCache**: `boolean`

If set to 'true', DynamicsWebApi adds a request header 'Cache-Control: no-cache'.Default value is 'false'.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[noCache](../wiki/callbacks-DynamicsWebApi.CRUDRequest#nocache)

___

### partitionId

• `Optional` **partitionId**: `string`

v.1.7.7+ A unique partition key value of a logical partition for non-relational custom entity data stored in NoSql tables of Azure heterogenous storage.

___

### skipNameCheck

• `Optional` **skipNameCheck**: `boolean`

Skips the collection name check in DynamicsWebApi.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[skipNameCheck](../wiki/callbacks-DynamicsWebApi.CRUDRequest#skipnamecheck)

___

### timeout

• `Optional` **timeout**: `number`

Sets a number of milliseconds before a request times out.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[timeout](../wiki/callbacks-DynamicsWebApi.CRUDRequest#timeout)

___

### token

• `Optional` **token**: `string`

Authorization Token. If set, onTokenRefresh will not be called.

#### Inherited from

[CRUDRequest](../wiki/callbacks-DynamicsWebApi.CRUDRequest).[token](../wiki/callbacks-DynamicsWebApi.CRUDRequest#token)
