[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchEntity

# Type Alias: SearchEntity

> **SearchEntity** = `object`

## Properties

### filter?

> `optional` **filter**: `string`

Filters applied on the entity.

***

### name

> **name**: `string`

Logical name of the table. Specifies scope of the query.

***

### searchColumns?

> `optional` **searchColumns**: `string`[]

List of columns to scope the query on. If empty, only the table primary name is searched on.

***

### selectColumns?

> `optional` **selectColumns**: `string`[]

List of columns that needs to be projected when table documents are returned in response. If empty, only the table primary name is returned.
