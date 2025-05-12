[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchEntity

# Type Alias: SearchEntity

> **SearchEntity** = `object`

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="filter"></a> `filter?` | `string` | Filters applied on the entity. |
| <a id="name"></a> `name` | `string` | Logical name of the table. Specifies scope of the query. |
| <a id="searchcolumns"></a> `searchColumns?` | `string`[] | List of columns to scope the query on. If empty, only the table primary name is searched on. |
| <a id="selectcolumns"></a> `selectColumns?` | `string`[] | List of columns that needs to be projected when table documents are returned in response. If empty, only the table primary name is returned. |
