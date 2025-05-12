[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchFacetResult

# Type Alias: SearchFacetResult

> **SearchFacetResult** = `object`

A facet query result that reports the number of documents with a field falling within a particular range or having a particular value or interval.

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="count"></a> `count?` | `number` | The count of documents falling within the bucket described by this facet. |
| <a id="from"></a> `from` | `any` | Value indicating the inclusive lower bound of the facet's range, or null to indicate that there's no lower bound. |
| <a id="optionalvalue"></a> `optionalvalue` | `any` | Another or optional value of the facet, populated while faceting on lookups. |
| <a id="to"></a> `to` | `any` | Value indicating the exclusive upper bound of the facet's range, or null to indicate that there's no upper bound. |
| <a id="type"></a> `type` | `"Value"` \| `"Range"` | Type of the facet. |
| <a id="value"></a> `value` | `any` | Value of the facet, or the inclusive lower bound if it's an interval facet. |
