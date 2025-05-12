[dynamics-web-api-wiki](../wiki/callbacks-v1-dynamics-web-api-callbacks) / [DynamicsWebApi](../wiki/callbacks-Namespace.DynamicsWebApi) / Expand

# Interface: Expand

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="expand"></a> `expand?` | `Expand`[] | An Array of Expand Objects representing the $expand Query Option value to control which related records need to be returned. |
| <a id="filter"></a> `filter?` | `string` | Use the $filter system query option to set criteria for which entities will be returned. |
| <a id="orderby"></a> `orderBy?` | `string`[] | An Array(of Strings) representing the order in which items are returned using the $orderby system query option.Use the asc or desc suffix to specify ascending or descending order respectively.The default is ascending if the suffix isn't applied. |
| <a id="property"></a> `property?` | `string` | A name of a single-valued navigation property which needs to be expanded. |
| <a id="select"></a> `select?` | `string`[] | An Array(of Strings) representing the $select OData System Query Option to control which attributes will be returned. |
| <a id="top"></a> `top?` | `number` | Limit the number of results returned by using the $top system query option.Do not use $top with $count! |
